# OpenHeretic

> In tribute to Philipp Emanuel Weidmann, the original author of Heretic, and his work in open-source AI.
>
> 谨以此项目致敬 Heretic 原作者 Philipp Emanuel Weidmann，感谢他为开源 AI 社区留下的工作。

OpenHeretic is an independent directory of projects and research on model behavior. It is not affiliated with Heretic or its original maintainers.

Heretic means someone who challenges established views. OpenHeretic carries that spirit into model-behavior research through open methods, traceable sources, and reproducible evidence.

## Website

The site is a static, bilingual (English and Simplified Chinese) directory and research resource.

It includes:

- Responsive layouts, with English and Simplified Chinese language options
- Dark and light themes, plus five color palettes
- A searchable project directory
- A VRAM planning calculator
- Research, evaluation, and project provenance notes
- SEO metadata, a favicon, and social preview images

The site has no build step, server-side code, tracking scripts, or third-party JavaScript dependencies. Web fonts are loaded from Google Fonts.

## Run locally

From the repository root, run:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>. You can also open `index.html` directly, but using a local server is recommended.

Launch scripts are available for Windows (`START-WINDOWS.bat`) and macOS / Linux (`START-MAC-LINUX.command`). Both require Python 3. Keep the terminal open while the server is running; press `Ctrl+C` to stop it. If port 8000 is in use, start the server on another port, for example `python -m http.server 8080`.

## Deploy to GitHub Pages

1. In repository settings, open **Pages** and select **GitHub Actions** as the deployment source.
2. Push to `main`; the included workflow publishes the repository root.
3. Check the workflow run for the published URL.

The site requires no build step, environment variables, or server-side runtime. Configure a custom domain and its DNS separately if needed.

## Contact

For inquiries, email [llm@openheretic.com](mailto:llm@openheretic.com).

## Content and limitations

- Heretic is listed as an archived project. Its repository and farewell issue are linked below.
- Oathburn is listed as a Heretic fork based on its maintainers' description. Inclusion is not a security review or endorsement.
- The site links to external model pages but does not host or redistribute model weights or restricted datasets.
- The VRAM calculator gives a rough planning estimate, not a benchmark or compatibility guarantee. It estimates weight memory and adds a user-selected allowance and workload buffer. It does not account for architecture-specific activations, KV cache, optimizer states, quantization overhead, memory fragmentation, or temporary tensors. Measure your own workload before provisioning hardware.
- The evaluation bars are decorative; they are not scores or test results.

## References

These sources were checked when the site content was prepared. Project status, licenses, revisions, and maintainers may change; check the linked repositories for current details.

- Heretic repository: <https://github.com/p-e-w/heretic>
- Heretic farewell / archive issue #601: <https://github.com/p-e-w/heretic/issues/601>
- Oathburn repository: <https://github.com/Oathbreaker-AI/oathburn>
- OBLITERATUS repository: <https://github.com/elder-plinius/OBLITERATUS>

## Before launch

- Confirm the GitHub Pages configuration and any custom-domain DNS settings.
- Set up a real submission process before inviting community project listings.
- Add a data review process before expanding the directory.
- Check accessibility and performance on the deployed site.
- Review the privacy notice before adding analytics, cookies, forms, or user accounts.
