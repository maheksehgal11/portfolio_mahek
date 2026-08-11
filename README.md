# Mahekdeep Kaur - Interactive Portfolio

A responsive, dependency-free personal portfolio for Mahekdeep Kaur. The site presents selected work, experience, technical skills, live sites, and contact details in a single static page.

## Run locally

No installation or build step is required. Open `index.html` in a browser, or serve this folder with any static-file server.

## Project files

- `index.html` - page structure and portfolio content
- `styles.css` - responsive styling and visual effects
- `script.js` - project data, interactions, and profile links
- `resume.pdf` - downloadable resume; add this file before publishing

## Required changes before publishing

1. Add Mahekdeep's final resume as `resume.pdf` in this folder. The **Download resume** link already points to this filename.
2. In `script.js`, replace the placeholder `profiles.github` and `profiles.linkedin` URLs with verified public profile links.
3. In `index.html`, replace `hello@mahekdeepkaur.dev` with the preferred public contact email. Update the matching `mailto:` link at the same time.
4. Add IconixStar's verified public URL to the **On the web** section, or remove that entry if it should not be shown publicly.
5. Review all project and experience descriptions for accuracy and remove any information that is confidential or no longer current.

## Deploy with GitHub Pages

1. Create a GitHub repository, such as `mahekdeep-portfolio`, and upload every file in this folder, including `resume.pdf`.
2. In the repository, go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder, then save.
5. GitHub will publish the site at `https://<username>.github.io/mahekdeep-portfolio/`.

## Deploy with Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, select **Add New > Project** and import the repository.
3. Choose **Other** as the framework preset and deploy. No build command is needed.

## Custom domain

Add the domain in the deployment provider's project settings, then create the DNS record it provides at your domain registrar. Once DNS has propagated, set the custom domain as primary. GitHub Pages and Vercel both provide HTTPS.
