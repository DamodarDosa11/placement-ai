import React, { useState } from 'react'
import { Card, Row, Col, Statistic, Empty, Input, Table, Button, Tag, Rate } from 'antd'
import { UserOutlined, TrophyOutlined, CheckCircleOutlined, SearchOutlined } from '@ant-design/icons'
import { useSelector, useDispatch } from 'react-redux'
import CandidateDetail from './CandidateDetail'
import { selectCandidate } from '../store/slices/candidateSlice'

const { Search } = Input

const InterviewerTab = () => {
  const [searchText, setSearchText] = useState('')
  const [showDetail, setShowDetail] = useState(false)

  const dispatch = useDispatch()
  const { candidates, selectedCandidate } = useSelector(state => state.candidates)

  const filteredCandidates = candidates.filter(candidate =>
    candidate.name?.toLowerCase().includes(searchText.toLowerCase()) ||
    candidate.email?.toLowerCase().includes(searchText.toLowerCase())
  )

  const getStats = () => {
    const total = candidates.length
    const completed = candidates.filter(c => c.completedAt).length
    const avgScore = total > 0 ? 
      candidates.reduce((sum, c) => sum + (c.score || 0), 0) / total : 0
    const highPerformers = candidates.filter(c => c.score >= 8).length

    return { total, completed, avgScore, highPerformers }
  }

  const stats = getStats()

  const handleViewCandidate = (candidate) => {
    dispatch(selectCandidate(candidate))
    setShowDetail(true)
  }

  const handleBackToList = () => {
    setShowDetail(false)
    dispatch(selectCandidate(null))
  }

  const columns = [
    {
      title: 'Candidate',
      dataIndex: 'name',
      key: 'name',
      render: (name, record) => (
        <div>
          <div style={{ fontWeight: 'bold' }}>{name}</div>
          <div style={{ fontSize: '12px', color: '#666' }}>{record.email}</div>
        </div>
      ),
    },
    {
      title: 'Score',
      dataIndex: 'score',
      key: 'score',
      sorter: (a, b) => (a.score || 0) - (b.score || 0),
      render: (score) => (
        <div>
          <div className={`candidate-score score-${score >= 8 ? 'excellent' : score >= 6 ? 'good' : score >= 4 ? 'fair' : 'poor'}`}>
            {score?.toFixed(1) || 'N/A'}/10
          </div>
          <Rate disabled value={(score || 0) / 2} style={{ fontSize: '12px' }} />
        </div>
      ),
    },
    {
      title: 'Questions',
      dataIndex: 'answers',
      key: 'questions',
      render: (answers) => `${answers?.length || 0}/6`,
    },
    {
      title: 'Completed',
      dataIndex: 'completedAt',
      key: 'completed',
      render: (date) => date ? new Date(date).toLocaleDateString() : 'In Progress',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button 
          type="primary" 
          size="small"
          onClick={() => handleViewCandidate(record)}
        >
          View Details
        </Button>
      ),
    },
  ]

  if (showDetail && selectedCandidate) {
    return <CandidateDetail onBack={handleBackToList} />
  }

  return (
    <div className="interviewer-tab">
      <Row gutter={16} style={{ marginBottom: '24px' }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Candidates"
              value={stats.total}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Completed"
              value={stats.completed}
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Average Score"
              value={stats.avgScore}
              precision={1}
              suffix="/10"
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="High Performers"
              value={stats.highPerformers}
              prefix={<TrophyOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Card title="All Candidates">
        {candidates.length > 0 ? (
          <>
            <div style={{ marginBottom: '16px' }}>
              <Search
                placeholder="Search candidates..."
                onChange={(e) => setSearchText(e.target.value)}
                style={{ width: 300 }}
              />
            </div>
            <Table
              columns={columns}
              dataSource={filteredCandidates}
              rowKey="id"
              pagination={{ pageSize: 10 }}
              scroll={{ x: 800 }}
            />
          </>
        ) : (
          <Empty 
            description="No candidates have taken the interview yet"
            style={{ padding: '60px 0' }}
          />
        )}
      </Card>
    </div>
  )
}

export default InterviewerTab