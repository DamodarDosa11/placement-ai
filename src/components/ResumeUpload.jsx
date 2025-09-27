import React, { useState, useRef } from 'react'
import { Upload, Button, message, Card, Form, Input, Progress } from 'antd'
import { InboxOutlined, CheckCircleOutlined } from '@ant-design/icons'
import { parseResumeFile } from '../utils/resumeParser'

const { Dragger } = Upload

const ResumeUpload = ({ onResumeProcessed }) => {
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [resumeData, setResumeData] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [form] = Form.useForm()

  const handleFileUpload = async (file) => {
    const isValidType = file.type === 'application/pdf' || 
                       file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'

    if (!isValidType) {
      message.error('Please upload only PDF or DOCX files!')
      return false
    }

    const isValidSize = file.size / 1024 / 1024 < 10
    if (!isValidSize) {
      message.error('File must be smaller than 10MB!')
      return false
    }

    setUploading(true)
    setUploadProgress(0)

    try {
      // Simulate progress
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(interval)
            return 90
          }
          return prev + 10
        })
      }, 200)

      // Parse resume
      const parsedData = await parseResumeFile(file)

      clearInterval(interval)
      setUploadProgress(100)

      setResumeData(parsedData)

      if (parsedData.missingFields.length > 0) {
        setShowForm(true)
        message.warning(`Please provide missing information: ${parsedData.missingFields.join(', ')}`)
      } else {
        message.success('Resume processed successfully!')
        onResumeProcessed(parsedData)
      }

    } catch (error) {
      message.error(`Failed to process resume: ${error.message}`)
    } finally {
      setUploading(false)
    }

    return false
  }

  const handleFormSubmit = (values) => {
    const completeData = { ...resumeData, ...values }
    setShowForm(false)
    message.success('Profile completed!')
    onResumeProcessed(completeData)
  }

  if (showForm && resumeData) {
    return (
      <Card title="Complete Your Profile" className="fade-in">
        <p>Please provide the missing information to continue:</p>
        <Form form={form} onFinish={handleFormSubmit} layout="vertical" initialValues={resumeData}>
          {resumeData.missingFields.includes('name') && (
            <Form.Item name="name" label="Full Name" rules={[{ required: true }]}>
              <Input placeholder="Enter your full name" />
            </Form.Item>
          )}
          {resumeData.missingFields.includes('email') && (
            <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
              <Input placeholder="Enter your email" />
            </Form.Item>
          )}
          {resumeData.missingFields.includes('phone') && (
            <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
              <Input placeholder="Enter your phone number" />
            </Form.Item>
          )}
          <Form.Item>
            <Button type="primary" htmlType="submit" size="large">
              Continue to Interview
            </Button>
          </Form.Item>
        </Form>
      </Card>
    )
  }

  if (resumeData && !showForm) {
    return (
      <Card 
        title="Resume Processed Successfully" 
        className="fade-in"
        extra={<CheckCircleOutlined style={{ color: '#52c41a', fontSize: 20 }} />}
      >
        <div>
          <p><strong>Name:</strong> {resumeData.name}</p>
          <p><strong>Email:</strong> {resumeData.email}</p>
          <p><strong>Phone:</strong> {resumeData.phone}</p>
        </div>
        <Button type="primary" size="large" onClick={() => onResumeProcessed(resumeData)}>
          Start Interview
        </Button>
      </Card>
    )
  }

  return (
    <Card title="Upload Your Resume" className="fade-in">
      <Dragger
        beforeUpload={handleFileUpload}
        showUploadList={false}
        disabled={uploading}
        className="upload-area"
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">Click or drag file to this area to upload</p>
        <p className="ant-upload-hint">Support for PDF and DOCX files. Maximum 10MB.</p>
      </Dragger>

      {uploading && (
        <div style={{ marginTop: 20 }}>
          <Progress percent={uploadProgress} status="active" />
          <p style={{ textAlign: 'center', marginTop: 8 }}>Processing your resume...</p>
        </div>
      )}
    </Card>
  )
}

export default ResumeUpload