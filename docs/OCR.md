# OCR Configuration

## How It Works

Vaxtrax uses Tesseract.js for Optical Character Recognition (OCR). When you upload a photo of a vaccine document, the app:

1. Extracts all text from the image
2. Runs regex patterns to find common fields
3. Returns structured data with confidence scores

## Supported Languages

By default, Vaxtrax uses English (`eng`). To add more languages:

### Backend

Edit `backend/src/routes/ocr.ts`:

```typescript
const result = await Tesseract.recognize(req.file.path, 'eng+spa', {
```

This adds Spanish support. Available languages: https://tesseract-ocr.github.io/tessdoc/Data-Files-in-different-versions.html

### Frontend

The frontend also runs Tesseract.js for client-side preview. Edit the language code in `frontend/src/components/OCRUpload.tsx` if you add client-side OCR.

## Improving Accuracy

### Document Tips

- Take photos in good lighting
- Avoid glare and shadows
- Keep the document flat
- Ensure text is in focus
- Use highest resolution available

### Custom Regex Patterns

To add custom patterns for specific document formats, edit `backend/src/routes/ocr.ts`:

```typescript
function extractCustomField(text: string): string | undefined {
  const match = text.match(/your-pattern-here/)
  return match ? match[1].trim() : undefined
}
```

## Training Custom Models

For specialized documents, you can train a custom Tesseract model:

1. Collect sample images
2. Use `jTessBoxEditor` or `tesstrain` to create training data
3. Replace the default `eng.traineddata` with your custom model

## Fallback

If OCR fails or confidence is low, the app always allows manual entry. The user confirms all extracted data before saving.
