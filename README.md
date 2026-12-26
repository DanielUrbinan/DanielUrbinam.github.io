# Daniel Urbina | Data Analyst & Web Developer

![Daniel Urbina — Data Analyst & Web Developer](./public/og-img.png)

I'm Daniel, a statistics student, data analyst and web developer.
I built this portfolio to share how I approach problems, from
choosing which sales metrics to visualize to testing how well
a classifier handles unfamiliar images.

## Selected projects

| Project                                                                                                 | What I worked on                                                                                                             |
| ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| [Velpet](https://danielurbinan.github.io/Velpet/)                                                       | Designed a responsive storefront for pet owners. Product search and filters are in progress.                                 |
| [Sales Performance Dashboard](https://drive.google.com/drive/folders/1BzXz20cKRkD9SPgerwJnozLLk7YRbFRB) | Used Power BI and Excel to compare sales trends, products and regions with illustrative data.                                |
| [Video Game Character Classification](https://github.com/DanielUrbinan/fantasy-character-classifier)                                                              | Compared three models using precision, recall and F1-score. I'm automating the evaluation in Python with pandas and pathlib. |
| Interactive Personal Portfolio                                                                          | Built a filterable project gallery with keyboard and swipe navigation, responsive animations and a contact form.             |

## How I built the site

I used HTML, CSS and JavaScript with Vite. GSAP and ScrollTrigger
handle the animations. On smaller screens, each skill card appears
independently as it enters the viewport. FormSubmit handles
contact messages.

## Performance

After optimizing images, my local desktop Lighthouse performance
score rose from 84 to 98. These are the results from one production
preview run. Scores can vary by device and test conditions.

| Performance | Accessibility | Best Practices | SEO |
| ----------- | ------------- | -------------- | --- |
| 98          | 100           | 96             | 100 |

## Run locally

With Node.js and npm installed, open a terminal in the project
root and run

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite.

To test the production build, run

```bash
npm run build
npm run preview
```

If you fork this project, change the FormSubmit address in
`index.html` before testing the contact form.

## Contact

[LinkedIn](https://www.linkedin.com/in/daniel-urbina-6532981aa) ·
[Email](mailto:danielurbina4tob@gmail.com)
