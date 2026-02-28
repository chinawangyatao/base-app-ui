import {
  AppstoreOutlined,
  BellOutlined,
  SettingOutlined,
} from '@ant-design/icons'
import { Avatar, Image } from 'antd'
import siderContentStyles from './styles/siderContent.module.scss'
import AppList from '@/layout/AppList.tsx'

const SiderContent = () => {
  return (
    <div className={'flex flex-col items-center justify-center h-full'}>
      <div className={'flex-1 py-2 flex flex-col items-center w-full'}>
        <Image
          preview={false}
          width={40}
          src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png?x-oss-process=image/blur,r_50,s_50/quality,q_1/resize,m_mfit,h_200,w_200"
        />
        <AppList />
      </div>
      <ul className={'flex flex-col justify-center items-center'}>
        <li className={siderContentStyles.operationBar}>
          <AppstoreOutlined />
        </li>
        <li className={siderContentStyles.operationBar}>
          <BellOutlined />
        </li>
        <li className={siderContentStyles.operationBar}>
          <SettingOutlined />
        </li>
        <li className={'my-2 cursor-pointer'}>
          <Avatar />
        </li>
      </ul>
    </div>
  )
}

export default SiderContent
