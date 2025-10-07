'use client'

import { useEffect, useRef, useState } from 'react'
import ReactPlayer from 'react-player'
import { useLocalStorage } from '@/hooks/use-localStorage'

interface Question {
  id: string
  timeStamp: number
  question: string
  options: string[]
  correctAnswer: number
}

interface VideoProgress {
  playedSeconds: number
  answeredQuestions: string[]
}

interface Props {
  videoUrl: string
  questions: Question[]
  lessonId: string
}

export function InteractiveVideoPlayer({ videoUrl, questions, lessonId }: Props) {
  const playerRef = useRef<ReactPlayer>(null)
  const [playing, setPlaying] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [showQuestion, setShowQuestion] = useState<Question | null>(null)
  const [hasError, setHasError] = useState(false)
  
  const [progress, setProgress] = useLocalStorage<VideoProgress>(
    `video-progress-${lessonId}`,
    { playedSeconds: 0, answeredQuestions: [] }
  )

  const handleError = (error: any) => {
    console.error('Video playback error:', error)
    setHasError(true)
  }

  useEffect(() => {
    // Restore progress when component mounts
    if (progress.playedSeconds > 0) {
      setCurrentTime(progress.playedSeconds)
    }
  }, [])

  const handleProgress = ({ playedSeconds }: { playedSeconds: number }) => {
    setCurrentTime(playedSeconds)
    setProgress(prev => ({ ...prev, playedSeconds }))

    // Check if we need to show a question
    const questionToShow = questions.find(q => {
      return (
        Math.abs(q.timeStamp - playedSeconds) < 0.5 && 
        !progress.answeredQuestions.includes(q.id)
      )
    })

    if (questionToShow) {
      setPlaying(false)
      setShowQuestion(questionToShow)
    }
  }

  const handleAnswerSubmit = (questionId: string, selectedAnswer: number) => {
    const question = questions.find(q => q.id === questionId)
    if (!question) return

    if (selectedAnswer === question.correctAnswer) {
      setProgress(prev => ({
        ...prev,
        answeredQuestions: [...prev.answeredQuestions, questionId]
      }))
      setShowQuestion(null)
      setPlaying(true)
    } else {
      // Show feedback for wrong answer
      alert('Incorrect answer. Please try again.')
    }
  }
  
    console.log('Rendering VideoPlayerWrapper with videoUrl:', videoUrl);

  return (
    <div className="relative">
      {hasError ? (
        <div className="flex items-center justify-center h-full bg-gray-100 text-red-500">
          Error loading video. Please try again.
        </div>
      ) : (
        <ReactPlayer
          ref={playerRef}
          url={videoUrl}
          playing={playing}
          controls={true}
          width="100%"
          height="100%"
          onError={handleError}
          progressInterval={500}
          onProgress={handleProgress}
          config={{
            file: {
              attributes: {
                controlsList: 'nodownload',
                preload: 'auto'
              }
            }
          }}
        />
      )}

      {showQuestion && (
        <div className="absolute top-0 left-0 w-full h-full bg-black/80 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg max-w-md">
            <h3 className="text-xl font-bold mb-4">{showQuestion.question}</h3>
            <div className="space-y-2">
              {showQuestion.options.map((option, index) => (
                <button
                  key={index}
                  className="w-full p-2 text-left border rounded hover:bg-gray-100"
                  onClick={() => handleAnswerSubmit(showQuestion.id, index)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}