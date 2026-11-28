# One Emoji, One Dream Vacation

![make.fun competition](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35.svg)
![rank](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/Aritoys89/one-emoji-dream-vacation/rank.svg)
![reward](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/Aritoys89/one-emoji-dream-vacation/reward.svg)

Our entry to the make.fun competition [One Emoji, One Dream Vacation](https://make.fun/bounty/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35): a program that sends exactly one emoji as a wordless postcard for the trip of our dreams.

## The pick

🗻 **Mount Fuji.** One grapheme, one code point, no words. A snow-capped mountain in a faraway country is the oldest travel postcard there is — a stranger sees the place before reading a word — and unlike the generic beach, it points at one particular dream: the Japan trip.

## How it runs

`main.ts` (Node 22) writes the single emoji, UTF-8, with no trailing newline, to `entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`).
