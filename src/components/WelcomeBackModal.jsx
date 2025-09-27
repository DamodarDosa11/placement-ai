import React, { useEffect, useState } from 'react'
import { Modal, Button, Typography, Space } from 'antd'
import { useSelector, useDispatch } from 'react-redux'
import { resumeSession, resetSession } from '../store/slices/interviewSlice'

const { Title, Text } = Typography

const WelcomeBackModal = () => {
  const [visible, setVisible] = useState(false)
  const dispatch = useDispatch()

  const { hasIncompleteSession, resumeData, currentQuestionIndex, questions } = useSelector(state => state.interview)

  useEffect(() => {
    if (hasIncompleteSession && resumeData?.name) {
      setVisible(true)
    }
  }, [hasIncompleteSession, resumeData])

  const handleResume = () => {
    dispatch(resumeSession())
    setVisible(false)
  }

  const handleStartNew = () => {
    dispatch(resetSession())
    setVisible(false)
  }

  return (
    <Modal
      title="Welcome Back!"
      open={visible}
      closable={false}
      maskClosable={false}
      footer={[
        <Button key="new" onClick={handleStartNew}>
          Start New Interview
        </Button>,
        <Button key="resume" type="primary" onClick={handleResume}>
          Resume Interview
        </Button>,
      ]}
      centered
    >
      <Space direction="vertical" style={{ width: '100%' }}>
        <Title level={4}>Resume Your Interview</Title>

        <Text>
          Hi <strong>{resumeData?.name}</strong>! You have an incomplete interview session.
        </Text>

        {questions && (
          <div style={{ 
            background: '#f0f2f5', 
            padding: '12px', 
            borderRadius: '6px',
            marginTop: '16px'
          }}>
            <Text strong>Your Progress:</Text>
            <br />
            <Text>Question {(currentQuestionIndex || 0) + 1} of {questions.length}</Text>
          </div>
        )}

        <Text type="secondary" style={{ fontSize: '14px', marginTop: '16px' }}>
          You can resume from where you left off or start a new interview.
        </Text>
      </Space>
    </Modal>
  )
}

export default WelcomeBackModal