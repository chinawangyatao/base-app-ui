import { MenuOutlined } from '@ant-design/icons'
import { Divider } from 'antd'

const AppList = () => {
  const appList = [
    {
      id: 1,
      title: '控制台',
      icon: <MenuOutlined />,
    },
    {
      id: 2,
      title: 'CMS',
      icon: <MenuOutlined />,
    },
    {
      id: 3,
      title: 'ERP',
      icon: <MenuOutlined />,
    },
    {
      id: 4,
      title: 'AI',
      icon: <MenuOutlined />,
    },
    {
      id: 5,
      title: '权限',
      icon: <MenuOutlined />,
    },
  ]
  return (
    <div className={'mt-2 w-full'}>
      <Divider />
      {appList.map((item) => (
        <div className={'px-1'}>
          <div
            key={item.id}
            className={
              'w-full flex flex-col justify-center items-center py-1 mt-1 cursor-pointer hover:bg-neutral-200 rounded-md shrink'
            }
          >
            <div className={'text-xl'}>{item.icon}</div>

            <span className={'text-xs pt-0.5'}>{item.title}</span>
          </div>
          <Divider />
        </div>
      ))}
    </div>
  )
}

export default AppList
