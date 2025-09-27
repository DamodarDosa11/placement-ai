import React from 'react'
import { Card, Button, Descriptions, Collapse, Typography, Tag, Rate, Progress } from 'antd'
import { ArrowLeftOutlined } from '@ant-design/icons'
import { useSelector } from 'react-redux'

const { Panel } = Collapse
const { Title, Text } = Typography

const CandidateDetail = ({ onBack }) => {
  const { selectedCandidate } = useSelector(state => state.candidates)

  if (!selectedCandidate) {
    return <div>No candidate selected</div>
  }

  const getScoreColor = (score) => {
    if (score >= 8) return '#52c41a'
    if (score >= 6) return '#1890ff' 
    if (score >= 4) return '#faad14'
    return '#ff4d4f'
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return 'green'
      case 'medium': return 'orange'
      case 'hard': return 'red'
      default: return 'blue'
    }
  }

  return (
    <div className="candidate-detail fade-in">
      <div style={{ marginBottom: '24px' }}>
        <Button icon={<ArrowLeftOutlined />} onClick={onBack}>
          Back to Candidates
        </Button>
      </div>

      <Card title="Candidate Profile" style={{ marginBottom: '24px' }}>
        <Descriptions bordered column={2}>
          <Descriptions.Item label="Name">{selectedCandidate.name}</Descriptions.Item>
          <Descriptions.Item label="Email">{selectedCandidate.email}</Descriptions.Item>
          <Descriptions.Item label="Phone">{selectedCandidate.phone}</Descriptions.Item>
          <Descriptions.Item label="Interview Date">
            {selectedCandidate.completedAt ? 
              new Date(selectedCandidate.completedAt).toLocaleString() : 
              'In Progress'
            }
          </Descriptions.Item>
          <Descriptions.Item label="Overall Score">
            <div>
              <Text strong style={{ fontSize: '18px', color: getScoreColor(selectedCandidate.score) }}>
                {selectedCandidate.score?.toFixed(1) || 'N/A'}/10
              </Text>
              <Rate disabled value={(selectedCandidate.score || 0) / 2} style={{ marginLeft: '8px' }} />
            </div>
          </Descriptions.Item>
          <Descriptions.Item label="Questions Answered">
            {selectedCandidate.answers?.length || 0} / {selectedCandidate.questions?.length || 6}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <Card title="Interview Questions & Answers">
        {selectedCandidate.questions && selectedCandidate.answers ? (
          <Collapse>
            {selectedCandidate.questions.map((question, index) => {
              const answer = selectedCandidate.answers.find(a => a.questionIndex === index)
              return (
                <Panel
                  header={
                    <div>
                      <Tag color={getDifficultyColor(question.difficulty)}>
                        {question.difficulty.toUpperCase()}
                      </Tag>
                      <span style={{ marginLeft: '8px' }}>
                        Question {index + 1}: {question.question.substring(0, 60)}...
                      </span>
                      {answer && (
                        <Tag color={getScoreColor(answer.score)} style={{ float: 'right' }}>
                          {answer.score}/10
                        </Tag>
                      )}
                    </div>
                  }
                  key={index}
                >
                  <div>
                    <Title level={5}>Question:</Title>
                    <Text>{question.question}</Text>

                    <Title level={5} style={{ marginTop: '16px' }}>Answer:</Title>
                    <Text>{answer?.answer || 'No answer provided'}</Text>

                    {answer && (
                      <div style={{ marginTop: '16px' }}>
                        <Text strong>Score: </Text>
                        <Text style={{ color: getScoreColor(answer.score) }}>
                          {answer.score}/10
                        </Text>

                        <br />

                        <Text strong>Time Spent: </Text>
                        <Text>{answer.timeSpent || 0}s / {question.timeLimit}s</Text>

                        <Progress 
                          percent={((answer.timeSpent || 0) / question.timeLimit) * 100}
                          size="small"
                          style={{ marginTop: '8px' }}
                        />
                      </div>
                    )}
                  </div>
                </Panel>
              )
            })}
          </Collapse>
        ) : (
          <Text type="secondary">No interview data available</Text>
        )}
      </Card>
    </div>
  )
}

export default CandidateDetail