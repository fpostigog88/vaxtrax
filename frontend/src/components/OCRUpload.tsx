import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Camera, Loader, FileImage } from 'lucide-react'
import { scanImage } from '../services/api'
import type { OCRResult } from '../types'

export function OCRUpload({ onResult }: { onResult: (result: OCRResult) => void }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const onDrop = useCallback(async (files: File[]) => {
    const file = files[0]
    if (!file) return
    setLoading(true)
    setError('')
    try {
      const result = await scanImage(file)
      onResult(result)
    } catch (err) {
      setError('Failed to scan image. Try manual entry.')
    } finally {
      setLoading(false)
    }
  }, [onResult])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 1,
    disabled: loading
  })

  return (
    <div className="space-y-3">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
          isDragActive ? 'border-sky-500 bg-sky-50' : 'border-gray-300 hover:border-gray-400'
        } ${loading ? 'opacity-50 pointer-events-none' : ''}`}
      >
        <input {...getInputProps()} capture="environment" />
        {loading ? (
          <div className="flex flex-col items-center gap-2">
            <Loader className="w-8 h-8 animate-spin text-sky-500" />
            <p className="text-sm text-gray-600">Scanning document...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Camera className="w-8 h-8 text-gray-400" />
            <p className="text-sm font-medium text-gray-700">
              {isDragActive ? 'Drop image here' : 'Tap to take photo or drop image'}
            </p>
            <p className="text-xs text-gray-500">We'll read the vaccine details automatically</p>
          </div>
        )}
      </div>
      {error && (
        <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
          <FileImage className="w-4 h-4" />
          {error}
        </div>
      )}
    </div>
  )
}
