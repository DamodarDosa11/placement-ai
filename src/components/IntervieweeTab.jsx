import React, { useState, useEffect } from 'react'
import { Steps, Card, Result, Button, message } from 'antd'
import { useSelector, useDispatch } from 'react-redux'
import ResumeUpload from './ResumeUpload'
import InterviewInterface from './InterviewInterface'
import { startInterview, completeInterview } from '../store/slices/interviewSlice'
import { addCandidate } from '../store/slices/candidateSlice'

const IntervieweeTab = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const dispatch = useDispatch()

  const { 
    resumeData, 
    currentQuestionIndex, 
    questions, 
    sessionComplete,
    answers 
  } = useSelector(state => state.interview)

  const handleResumeProcessed = (data) => {
    dispatch(startInterview(data))
    setCurrentStep(1)
    message.success('Resume processed! Starting interview...')
  }

  const handleInterviewComplete = (finalAnswers, finalScore) => {
    dispatch(completeInterview({ answers: finalAnswers, score: finalScore }))

    // Add to candidates list
    dispatch(addCandidate({
      ...resumeData,
      score: finalScore,
      answers: finalAnswers,
      questions,
      completedAt: new Date().toISOString()
    }))

    setCurrentStep(2)
    message.success('Interview completed successfully!')
  }

  const resetInterview = () => {
    setCurrentStep(0)
    dispatch({ type: 'interview/resetSession' })
  }

  const steps = [
    {
      title: 'Upload Resume',
      description: 'Upload and verify your details',
    },
    {
      title: 'Interview',
      description: 'Answer AI-generated questions',
    },
    {
      title: 'Complete',
      description: 'Review your performance',
    },
  ]

  return (
    <div className="interviewee-tab">
      <Steps current={currentStep} items={steps} className="interview-steps" />

      {currentStep === 0 && (
        <ResumeUpload onResumeProcessed={handleResumeProcessed} />
      )}

      {currentStep === 1 && (
        <InterviewInterface 
          onComplete={handleInterviewComplete}
        />
      )}

      {currentStep === 2 && sessionComplete && (
        <Result
          status="success"
          title="Interview Completed!"
          subTitle="Thank you for completing the interview. Your responses have been recorded and will be reviewed by our team."
          extra={[
            <Button type="primary" key="restart" onClick={resetInterview}>
              Take Another Interview
            </Button>
          ]}
        />
      )}
    </div>
  )
}

export default IntervieweeTab