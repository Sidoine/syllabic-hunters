#!/usr/bin/env python3
"""Plan and verify Cartoon Studio video dimensions and timing using stdlib only."""

from __future__ import annotations

import argparse
import json
import math
import struct
import sys
from pathlib import Path


ASPECT_PRESETS = {
    "1:1 (Square)": 1.0,
    "2:3 (Portrait Photo)": 2 / 3,
    "3:2 (Photo)": 3 / 2,
    "3:4 (Portrait Standard)": 3 / 4,
    "4:3 (Standard)": 4 / 3,
    "9:16 (Portrait Widescreen)": 9 / 16,
    "16:9 (Widescreen)": 16 / 9,
    "21:9 (Ultrawide)": 21 / 9,
}


def image_size(path: Path) -> tuple[int, int]:
    data = path.read_bytes()
    if data.startswith(b"\x89PNG\r\n\x1a\n") and len(data) >= 24:
        return struct.unpack(">II", data[16:24])
    if data[:2] == b"\xff\xd8":
        pos = 2
        while pos + 4 <= len(data):
            if data[pos] != 0xFF:
                pos += 1
                continue
            marker = data[pos + 1]
            pos += 2
            if marker in (0xD8, 0xD9) or 0xD0 <= marker <= 0xD7:
                continue
            length = struct.unpack(">H", data[pos : pos + 2])[0]
            if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
                height, width = struct.unpack(">HH", data[pos + 3 : pos + 7])
                return width, height
            pos += length
    raise ValueError(f"Format d'image non pris en charge ou dimensions introuvables : {path}")


def mp4_info(path: Path) -> tuple[int, int, float]:
    data = path.read_bytes()

    def boxes(start: int, end: int):
        pos = start
        while pos + 8 <= end:
            size = struct.unpack(">I", data[pos : pos + 4])[0]
            kind = data[pos + 4 : pos + 8]
            header = 8
            if size == 1:
                if pos + 16 > end:
                    break
                size = struct.unpack(">Q", data[pos + 8 : pos + 16])[0]
                header = 16
            elif size == 0:
                size = end - pos
            if size < header or pos + size > end:
                break
            yield pos, size, kind, header
            pos += size

    duration = None
    tracks: list[tuple[int, int]] = []
    for pos, size, kind, header in boxes(0, len(data)):
        if kind != b"moov":
            continue
        for child, child_size, child_kind, child_header in boxes(pos + header, pos + size):
            if child_kind == b"mvhd":
                version = data[child + child_header]
                if version == 1:
                    scale, ticks = struct.unpack(">IQ", data[child + child_header + 20 : child + child_header + 32])
                else:
                    scale, ticks = struct.unpack(">II", data[child + child_header + 12 : child + child_header + 20])
                duration = ticks / scale if scale else None
            elif child_kind == b"trak":
                for track_box, track_size, track_kind, track_header in boxes(child + child_header, child + child_size):
                    if track_kind != b"tkhd":
                        continue
                    version = data[track_box + track_header]
                    width, height = struct.unpack(">II", data[track_box + track_size - 8 : track_box + track_size])
                    width, height = width >> 16, height >> 16
                    if width and height:
                        tracks.append((width, height))
                    break
    if duration is None or not tracks:
        raise ValueError(f"Dimensions ou durée MP4 introuvables : {path}")
    # Prefer the largest non-square track (video); audio tracks have no display size.
    width, height = max(tracks, key=lambda size: size[0] * size[1])
    return width, height, duration


def h3_target(narration_seconds: float) -> tuple[float, float]:
    requested = min(15.0, max(5.0, math.ceil((narration_seconds + 0.5) * 10) / 10))
    frames = max(5, round(requested * 24))
    frames += (5 - frames % 17) % 17
    return requested, frames / 24


def aspect_name(width: int, height: int) -> tuple[str, float]:
    ratio = width / height
    name = min(ASPECT_PRESETS, key=lambda label: abs(math.log(ratio / ASPECT_PRESETS[label])))
    return name, abs(ratio / ASPECT_PRESETS[name] - 1)


def plan(args: argparse.Namespace) -> int:
    width, height = image_size(args.image)
    ratio_name, ratio_error = aspect_name(width, height)
    if args.narration_seconds <= 0 or args.narration_seconds > 14.5:
        print("Erreur : MiniMax H3 doit couvrir 5–15 secondes; raccourcis ou divise toute narration de plus de 14,5 s.", file=sys.stderr)
        return 2
    requested, expected = h3_target(args.narration_seconds)
    result = {
        "source_image": str(args.image),
        "source_width": width,
        "source_height": height,
        "source_ratio": f"{width}:{height}",
        "comfy_aspect_ratio": ratio_name,
        "ratio_preset_relative_error": round(ratio_error, 6),
        "duration_seconds_to_set_in_workflow": requested,
        "expected_h3_output_seconds": round(expected, 3),
        "narration_seconds": args.narration_seconds,
        "comfyui_slot_values": {"aspect_ratio": ratio_name, "duration_seconds": requested},
        "workflow_note": "Set the actual aspect_ratio and duration slots; prompt text alone does not control either value.",
    }
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0 if ratio_error <= 0.01 else 2


def verify(args: argparse.Namespace) -> int:
    source_width, source_height = image_size(args.image)
    video_width, video_height, video_seconds = mp4_info(args.video)
    source_ratio = source_width / source_height
    video_ratio = video_width / video_height
    ratio_error = abs(video_ratio / source_ratio - 1)
    duration = video_seconds
    min_seconds = args.narration_seconds - args.duration_tolerance
    max_seconds = args.max_duration_seconds or args.narration_seconds + args.allowed_tail
    result = {
        "source_dimensions": [source_width, source_height],
        "video_dimensions": [video_width, video_height],
        "source_ratio": round(source_ratio, 6),
        "video_ratio": round(video_ratio, 6),
        "ratio_relative_error": round(ratio_error, 6),
        "narration_seconds": args.narration_seconds,
        "video_seconds": round(video_seconds, 3),
        "acceptable_duration_seconds": [round(min_seconds, 3), round(max_seconds, 3)],
        "ok": ratio_error <= args.ratio_tolerance and min_seconds <= duration <= max_seconds,
    }
    print(json.dumps(result, ensure_ascii=False, indent=2))
    if ratio_error > args.ratio_tolerance:
        print("ERREUR : le clip ne respecte pas le ratio de l'image source; ne pas l'importer.", file=sys.stderr)
    if not min_seconds <= duration <= max_seconds:
        print("ERREUR : la durée du clip ne couvre pas correctement la narration; ne pas l'importer.", file=sys.stderr)
    return 0 if result["ok"] else 1


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    plan_parser = sub.add_parser("plan", help="Calcule les paramètres ComfyUI depuis l'image et la narration.")
    plan_parser.add_argument("--image", type=Path, required=True)
    plan_parser.add_argument("--narration-seconds", type=float, required=True)
    plan_parser.set_defaults(run=plan)
    verify_parser = sub.add_parser("verify", help="Vérifie le ratio et la durée d'un MP4 avant import.")
    verify_parser.add_argument("--image", type=Path, required=True)
    verify_parser.add_argument("--video", type=Path, required=True)
    verify_parser.add_argument("--narration-seconds", type=float, required=True)
    verify_parser.add_argument("--ratio-tolerance", type=float, default=0.01)
    verify_parser.add_argument("--duration-tolerance", type=float, default=0.1)
    verify_parser.add_argument("--allowed-tail", type=float, default=1.5)
    verify_parser.add_argument("--max-duration-seconds", type=float)
    verify_parser.set_defaults(run=verify)
    args = parser.parse_args()
    try:
        return args.run(args)
    except (OSError, ValueError, struct.error) as exc:
        print(f"Erreur : {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
