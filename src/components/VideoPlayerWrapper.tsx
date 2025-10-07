'use client'

import { Suspense } from 'react'
import dynamic from 'next/dynamic'

const InteractiveVideoPlayer = dynamic(
  () => import('./InteractiveVideoPlayer').then(mod => mod.InteractiveVideoPlayer),
  { ssr: false }
)

interface VideoPlayerWrapperProps {
  videoUrl: string
  questions: Array<{
    id: string
    timeStamp: number
    question: string
    options: string[]
    correctAnswer: number
  }>
  lessonId: string
}

export function VideoPlayerWrapper() {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <Suspense fallback={
        <div className="w-full aspect-video bg-gray-100 flex items-center justify-center">
          Loading video player...
        </div>
      }>
        <InteractiveVideoPlayer
          videoUrl="/videos/lesson1.mp4"  // Make sure this file exists in public/videos/
          questions={[]}
          lessonId="test-lesson"
        />
      </Suspense>
    </div>
  )
}