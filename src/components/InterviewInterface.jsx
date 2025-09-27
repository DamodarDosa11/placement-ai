import React, { useState, useEffect } from 'react'
import { Card, Button, Input, Progress, Typography, Space, message } from 'antd'
import { useSelector, useDispatch } from 'react-redux'
import { nextQuestion, submitAnswer, decrementTimer } from '../store/slices/interviewSlice'
import { scoreAnswer } from '../utils/mockAI'

const { TextArea } = Input
const { Title, Text } = Typography

const InterviewInterface = ({ onComplete }) => {
  const [currentAnswer, setCurrentAnswer] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const dispatch = useDispatch()
  const { 
    questions, 
    currentQuestionIndex, 
    timeRemaining, 
    isActive,
    answers 
  } = useSelector(state => state.interview)

  const currentQuestion = questions[currentQuestionIndex]

  // Timer effect
  useEffect(() => {
    let interval
    if (isActive && timeRemaining > 0) {
      interval = setInterval(() => {
        dispatch(decrementTimer())
      }, 1000)
    } else if (timeRemaining === 0 && isActive) {
      handleTimeUp()
    }
    return () => clearInterval(interval)
  }, [isActive, timeRemaining, dispatch])

  const handleTimeUp = () => {
    if (currentAnswer.trim()) {
      handleSubmitAnswer()
    } else {
      handleSkip()
    }
  }

  const handleSubmitAnswer = async () => {
    if (!currentAnswer.trim()) {
      message.warning('Please provide an answer before submitting')
      return
    }

    setSubmitting(true)
    try {
      const scoring = await scoreAnswer(currentQuestion, currentAnswer)

      dispatch(submitAnswer({
        answer: currentAnswer,
        score: scoring.score
      }))

      if (currentQuestionIndex < questions.length - 1) {
        dispatch(nextQuestion())
        setCurrentAnswer('')
      } else {
        // Interview complete
        const finalAnswers = [...answers, {
          questionIndex: currentQuestionIndex,
          question: currentQuestion.question,
          answer: currentAnswer,
          score: scoring.score
        }]

        const avgScore = finalAnswers.reduce((sum, ans) => sum + ans.score, 0) / finalAnswers.length
        onComplete(finalAnswers, avgScore)
      }
    } catch (error) {
      message.error('Failed to submit answer')
    } finally {
      setSubmitting(false)
    }
  }

  const handleSkip = () => {
    dispatch(submitAnswer({
      answer: '',
      score: 0
    }))

    if (currentQuestionIndex < questions.length - 1) {
      dispatch(nextQuestion())
      setCurrentAnswer('')
    } else {
      const finalAnswers = [...answers, {
        questionIndex: currentQuestionIndex,
        question: currentQuestion.question,
        answer: '',
        score: 0
      }]
      const avgScore = finalAnswers.reduce((sum, ans) => sum + ans.score, 0) / finalAnswers.length
      onComplete(finalAnswers, avgScore)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return '#52c41a'
      case 'medium': return '#faad14'  
      case 'hard': return '#ff4d4f'
      default: return '#1890ff'
    }
  }

  if (!currentQuestion) {
    return <div>Loading question...</div>
  }

  return (
    <div className="interview-interface fade-in">
      <div style={{ display: 'flex', gap: '24px' }}>
        <div style={{ flex: 1 }}>
          <Card title={`Question ${currentQuestionIndex + 1} of ${questions.length}`}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text strong style={{ 
                  color: getDifficultyColor(currentQuestion.difficulty),
                  textTransform: 'uppercase',
                  fontSize: '12px'
                }}>
                  {currentQuestion.difficulty} Question
                </Text>
                <Text type="secondary">
                  Time Limit: {currentQuestion.timeLimit}s
                </Text>
              </div>

              <Title level={4}>{currentQuestion.question}</Title>

              <TextArea
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder="Type your answer here..."
                rows={6}
                disabled={submitting || !isActive}
              />

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <Button onClick={handleSkip} disabled={submitting}>
                  Skip Question
                </Button>
                <Button 
                  type="primary" 
                  onClick={handleSubmitAnswer}
                  loading={submitting}
                  disabled={!currentAnswer.trim()}
                >
                  Submit Answer
                </Button>
              </div>
            </Space>
          </Card>
        </div>

        <div style={{ width: '300px' }}>
          <Card title="Progress" className="timer-container">
            <div className="timer-display">
              {formatTime(timeRemaining)}
            </div>
            <Progress 
              percent={((currentQuestion.timeLimit - timeRemaining) / currentQuestion.timeLimit) * 100}
              strokeColor={timeRemaining <= 10 ? '#ff4d4f' : '#1890ff'}
              showInfo={false}
            />
            <Text style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
              {isActive ? 'Time remaining' : 'Paused'}
            </Text>
          </Card>

          <Card title="Interview Progress" style={{ marginTop: '16px' }}>
            <Progress 
              percent={((currentQuestionIndex + 1) / questions.length) * 100}
              format={() => `${currentQuestionIndex + 1}/${questions.length}`}
            />
            <div style={{ marginTop: '12px' }}>
              <Text type="secondary" style={{ fontSize: '12px' }}>
                Questions completed: {answers.length}
              </Text>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default InterviewInterface