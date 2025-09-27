import React from 'react'
import { Tabs } from 'antd'
import { UserOutlined, DashboardOutlined } from '@ant-design/icons'
import IntervieweeTab from './IntervieweeTab'
import InterviewerTab from './InterviewerTab'

const MainInterface = () => {
  const items = [
    {
      key: 'interviewee',
      label: (
        <span>
          <UserOutlined />
          Interviewee
        </span>
      ),
      children: <IntervieweeTab />,
    },
    {
      key: 'interviewer', 
      label: (
        <span>
          <DashboardOutlined />
          Interviewer
        </span>
      ),
      children: <InterviewerTab />,
    },
  ]

  return (
    <div className="main-interface">
      <h1 className="app-title">AI-Powered Interview Assistant</h1>
      <Tabs defaultActiveKey="interviewee" items={items} centered size="large" />
    </div>
  )
}

export default MainInterface