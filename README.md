# DermaClinic

```
Version: 0.1beta
License: MIT
```

This software is intended as an internal tool for a small dermatology clinic (client name not disclosed, permission for open source granted). It features:
- Dynamic homepage, modifiable and extendable in the backoffice.
- Multiple languages, as of this moment Spanish, English and Portuguese.
- Appointment reservation support.
- Digital clinic history, inmutable records, exportable to PDF and capable to sharing it to the clients with no auth trouble.

_**Disclaimer:** this software is NOT intended as commercial software, SaaS, paid or a purchaseable product. It is intended to serve as an internal tool for the already mentioned dermatology clinic and as a way to promote the same._

## Gallery

As this project is in beta, it will not have a proper gallery until completed. However, here is a [small preview](https://drive.google.com/drive/folders/1JbZoa_UKVHli9ERViC1vhWNwVkNFzbL6?usp=drive_link) of the work so far.

## If you want to use it...

The license is MIT so it is open source and can be used for ANY purpose (commercial included) as long as the source code is acredited accordingly.

To execute the project you will need:
- .NET core 10
- Node.js v22 or newer
- Python (optional, the beta uses a local server for the uploaded files)
- Task, for easily running the commands

For the execution commands refer to [`task.yml`](./Taskfile.yml) file, where all the commands are listed and described. Using Task run locally:

```
task -l
```

to reveal all the available commands in the console.

## Gen AI disclosure

This `readme` and great part of the code was written by me manually, some AI tools like free chatbots where used. Full list of AI tools used below:
- Claude (chat, model Sonnet 4.6, free tier, 70% of AI usage, used for code writing)
- ChatGPT (chat, default free model, free tier, 20% of AI usage, used for research and brainstorming)
- Codex (agent, model Sonnet 4.6, free tier, 10% of AI usage, project layout on a previous unavailable version)