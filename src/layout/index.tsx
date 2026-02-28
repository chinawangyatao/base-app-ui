import { Layout } from 'antd'
import { Outlet } from '@tanstack/react-router'

import ContentStyle from './styles/conten.module.scss'
import SiderContent from '@/layout/SiderContent.tsx'

const { Sider, Content } = Layout

const Index = () => {
  return (
    <Layout>
      <Sider
        width="68"
        className={'h-screen !bg-gray-50  border-r border-gray-200'}
      >
        <SiderContent />
      </Sider>
      <Layout>
        <Content className={ContentStyle.contentContainer}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}

export default Index
