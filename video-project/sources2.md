# Sources — Film 2 (laughter & health)

The narration's claims were checked against the research literature. The film
deliberately keeps the honest caveat on screen: laughter is linked to lower
stress and better mood, but a **direct increase in lifespan has not been proven**.

## What the evidence supports

- **Laughter interventions reduce perceived stress and raise mood/happiness.**
  A 2023 systematic review/meta-analysis of laughter interventions found reduced
  perceived stress (Z ≈ −4.705, p < .001) and increased happiness, while noting
  *little evidence of stress-moderating effects on physical health and no
  evidence of increased longevity with greater humor*.
  https://www.researchgate.net/publication/372896429
  → supports beats 4–5 ("reduce stress / improve mood / more relaxed") and the
  beat 8 caveat ("not proven").

- **Yamakoshi et al. (2025), "Effects of Laughter on Focus and Stress in
  Middle-Aged Adults: A Single-Blind, Randomized Controlled Trial", BMC
  Complement. Altern. Med. 25(1):123.** 25 adults (40–65); a 4-minute comedy clip
  vs a control clip increased parasympathetic activity, lowered psychological
  stress, and improved mood/focus. Best citable primary source for the
  stress/mood beat.
  Summarized: https://www.psychologytoday.com/us/blog/why-bad-looks-good/202610/lighten-up-laughter-is-good-medicine

- **Association ≠ causation.** Observational links between laughter frequency and
  better cardiovascular health do not establish that laughing *causes* a longer
  life. https://igniton.com/blogs/longevity/does-laughing-make-you-live-longer
  → supports beat 6 ("some studies find … tend to have better health") framed as
  "ASSOCIATION, NOT PROOF", and beat 7's question.

## What was deliberately NOT put on screen

Marketing pages (e.g. laughmd.com) quote sensational, unverifiable figures
("400 studies", "cortisol −31.9% / −37%", "15-year study, −48% all-cause
mortality"). These are marketing-grade and not reliably sourced, so **none of
these numbers appear in the film**. The script's own correction ("Scientists
haven't proven that laughing directly increases your lifespan") is the editorial
anchor, and the visuals reinforce it.

## Narration transcript (whisper, en; word-clock in src/timing/words2.json)

```
[ 0.00- 3.16] Have you ever heard that laughing can make you live longer?
[ 3.16- 7.84] Well, apparently, your terrible jokes might actually be good for your health.
[ 7.84- 9.44] Here's the interesting part.
[ 9.44-13.48] When you laugh, your body can reduce stress and improve your mood.
[13.48-15.92] It can even help you feel more relaxed.
[15.92-20.92] And some studies have found that people who laugh more often tend to have better health.
[20.92-24.76] But does that mean laughing actually makes you live longer?
[24.76-30.16] Hold on, dude. Scientists haven't proven that laughing directly increases your lifespan.
[30.16-34.52] So, unfortunately, laughing at memes won't make you immortal.
[34.52-36.44] I know. Tragic.
[36.44-38.04] But here's the good news.
[38.04-42.16] Laughing is free, it feels good, and it might help your health.
[42.16-44.12] So go ahead, laugh a little.
[44.12-47.88] And if you didn't laugh at this video, bro, we need to talk.
```

ASR: whisper.cpp `ggml-small`, two passes (language auto → en; word timestamps
`-ml 1 -sow`). Raw outputs in `.agent-resources/asr2/{full.json,words.json}`.
One merged token: "to" in "we need to talk" (~20 ms) — anchored on "need"
(`PHRASE2.weNeedToTalk = 46.85`).
