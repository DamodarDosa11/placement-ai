// Mock resume parser - in real app would use PDF.js and Mammoth
export const parseResumeFile = async (file) => {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 1500))

  // Mock extracted data
  const mockData = {
    name: 'John Doe',
    email: 'john.doe@email.com', 
    phone: '+1-555-0123',
    missingFields: []
  }

  // Randomly simulate missing fields for demo
  if (Math.random() > 0.7) {
    mockData.name = ''
    mockData.missingFields.push('name')
  }

  if (Math.random() > 0.8) {
    mockData.email = ''
    mockData.missingFields.push('email')
  }

  return mockData
}