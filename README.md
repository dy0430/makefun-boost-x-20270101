[![make.fun](https://make.fun/badge/boost-x-daily-20261231-2000.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000)
![rank](https://make.fun/badge/boost-x-daily-20261231-2000/dy0430/makefun-boost-x-20270101/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261231-2000/dy0430/makefun-boost-x-20270101/reward.svg)

makefun-boost-x-20270101 entry for make.fun bounty

This repository is an entry in the make.fun bounty "Boost make.fun's newest posts on X" (link: https://make.fun/bounty/boost-x-daily-20261231-2000). It contains a POSTS.json file with four X status URLs and a main.ts program that copies POSTS.json from a source directory to an output directory.

POSTS.json holds an array of four X status URLs, each pointing to a specific post on x.com. The program reads POSTS.json from the source directory specified by the MAKEFUN_BOT_DIR environment variable (default /bot), validates that it contains between 1 and 4 valid x.com status URLs (each must be an https URL on x.com whose path contains /status/ followed by digits only, with no duplicates), and copies the exact original bytes to the output directory specified by MAKEFUN_OUTPUT_DIR (default /output).

To run locally with Node 22:

```
MAKEFUN_BOT_DIR=/path/to/source MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

## Entry notes

The four listed posts are the entry for this bounty. The program makes no network requests — it simply copies POSTS.json from the source directory to the output directory. The program is deterministic across repeated runs: given the same input, it always produces the same output.