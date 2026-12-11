# Triple Joy Creative Portfolio

## Open it on your computer

1. Extract the ZIP and open the `triple-joy-portfolio` folder in VS Code.
2. In the VS Code terminal, run `npm ci` and then `npm run dev`.
3. Open the local address printed in the terminal.

## Add your files and links

Everything you need to edit lives in `src/content.js`. Put files you want the site to serve in `public/media/`. When listing them in the content file, use `./media/` followed by the filename, as in `./media/joy-portrait.jpg`.

| What to add | Where to update |
| --- | --- |
| One portrait for Home and About | Put `joy-portrait.jpg` in `public/media/` and set `profile.portrait` to `./media/joy-portrait.jpg`. |
| 3–5 finished videos | Paste a full YouTube or TikTok video URL, or add a finished MP4 to `public/media/` and use its relative path. Set `src` on the corresponding gallery entry. Use the full TikTok URL with `/video/` in it for an embedded player. |
| Thumbnails | Add a JPG or WebP for each video and fill its `thumbnail` field. A still from the actual video works well. |
| Your role and video orientation | Set `role` to what you did and `format` to `vertical` or `landscape`. |
| Homepage showreel | Set `profile.showreel` to its MP4 path or video URL and `profile.showreelCover` to its thumbnail path. |
| Contact details | Fill `profile.email`, `profile.linkedin`, `profile.instagram` and `profile.tiktok` with the details you want published. |
| Social media CV | Add the PDF to `public/media/` and fill `profile.cv` with its path. |

For example, replace the blank fields on the law dinner entry with:

```js
{
  title: 'Law Dinner',
  role: 'Filmed & edited',
  category: 'Videography',
  format: 'vertical',
  src: './media/law-dinner.mp4',
  thumbnail: './media/law-dinner.webp',
}
```

Start with one Jowis Studio video, one creator-supplied edit and one event video. Use finished work you have permission to share. A Google Drive share link is usable as a source link. For playback inside the gallery, use an embeddable YouTube or TikTok video or an MP4.

The gallery includes prepared entries while the final media is being gathered. The decorative camera image is a temporary hero visual. The About page uses a Triple Joy monogram until a portrait is configured.

## Build and host

Run `npm run build` to produce `dist/` and `npm run preview` to check that build. To deploy with Netlify, push this folder's contents to your portfolio repository, link the repository in Netlify and use the included configuration. The build command is `npm run build` and the publish folder is `dist`.

## Add projects later

Copy a project in the `projects` array and give it a unique `id`. Include what the project was for, the work you personally did and any results you can verify. Add your friend's fashion brand when you have finished examples to show.
