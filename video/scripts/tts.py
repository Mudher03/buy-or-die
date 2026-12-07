"""Batch edge-tts. Usage: tts.py jobs.json  -> writes mp3s + <out>.json word timings (seconds)."""
import asyncio, json, sys, os
import edge_tts

async def one(job, sem):
    out = job["out"]
    meta = out[:-4] + ".json"
    if os.path.exists(out) and os.path.exists(meta) and os.path.getsize(out) > 500:
        return
    async with sem:
        for attempt in range(5):
            try:
                c = edge_tts.Communicate(job["text"], job["voice"], rate=job["rate"], pitch=job["pitch"], boundary="WordBoundary")
                words = []
                with open(out + ".part", "wb") as f:
                    async for ch in c.stream():
                        if ch["type"] == "audio":
                            f.write(ch["data"])
                        elif ch["type"] == "WordBoundary":
                            words.append({"t": ch["offset"] / 1e7, "d": ch["duration"] / 1e7, "w": ch["text"]})
                os.replace(out + ".part", out)
                json.dump(words, open(meta, "w"))
                return
            except Exception as e:
                print("retry", job["out"], e, file=sys.stderr)
                await asyncio.sleep(2 + attempt * 3)
        raise SystemExit("TTS failed for " + out)

async def main():
    jobs = json.load(open(sys.argv[1]))
    sem = asyncio.Semaphore(6)
    await asyncio.gather(*[one(j, sem) for j in jobs])

asyncio.run(main())
