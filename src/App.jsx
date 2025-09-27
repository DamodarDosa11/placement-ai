import React from 'react'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { ConfigProvider, Spin } from 'antd'
import { store, persistor } from './store/store'
import MainInterface from './components/MainInterface'
import WelcomeBackModal from './components/WelcomeBackModal'
import './App.css'

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<div style={{textAlign: 'center', padding: '100px'}}><Spin size="large" /></div>} persistor={persistor}>
        <ConfigProvider theme={{ token: { colorPrimary: '#1890ff' } }}>
          <div className="App">
            <WelcomeBackModal />
            <MainInterface />
          </div>
        </ConfigProvider>
      </PersistGate>
    </Provider>
  )
}

export default App