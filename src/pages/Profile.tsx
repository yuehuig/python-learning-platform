import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

const Profile = () => {
  const { user, logout } = useAuthStore()
  
  // 默认用户数据，当user为null时使用
  const defaultUser = {
    name: '用户',
    email: 'user@example.com',
    joinDate: '2024-01-01',
    avatar: 'https://via.placeholder.com/100'
  }
  
  // 使用从authStore获取的用户数据，如果没有则使用默认数据
  const currentUser = user || defaultUser

  // 模拟学习数据
  const learningData = {
    totalCourses: 3,
    completedCourses: 0,
    inProgressCourses: 2,
    totalExercises: 45,
    completedExercises: 12,
    totalLearningHours: 15.5
  }

  // 模拟成就数据
  const achievements = [
    {
      id: '1',
      name: 'Python初学者',
      description: '完成第一个Python课程',
      earnedAt: '2024-01-15',
      icon: '🎯'
    },
    {
      id: '2',
      name: '代码实践者',
      description: '完成10个编程练习',
      earnedAt: '2024-01-20',
      icon: '💻'
    },
    {
      id: '3',
      name: '学习达人',
      description: '连续学习7天',
      earnedAt: '2024-01-25',
      icon: '🔥'
    }
  ]

  // 模拟最近学习记录
  const recentActivities = [
    {
      id: '1',
      type: 'course',
      title: 'Python基础入门',
      action: '学习了章节 3: 基本语法',
      time: '今天 14:30'
    },
    {
      id: '2',
      type: 'exercise',
      title: '练习：计算斐波那契数列',
      action: '提交了练习',
      time: '今天 13:15'
    },
    {
      id: '3',
      type: 'course',
      title: 'Python基础入门',
      action: '学习了章节 2: 环境搭建',
      time: '昨天 16:45'
    }
  ]

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">个人中心</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 个人资料 */}
        <div className="card md:col-span-1 p-5">
          <div className="flex flex-col items-center gap-2">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-primary flex items-center justify-center bg-dark-200">
              {currentUser.avatar ? (
                <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-2xl font-bold text-primary">{currentUser.name.charAt(0)}</span>
              )}
            </div>
            <div className="text-center">
              <h2 className="text-lg font-bold text-light">{currentUser.name}</h2>
              <p className="text-gray-400 text-sm">{currentUser.email}</p>
            </div>
            <button className="btn-primary w-full py-2">编辑资料</button>
            <button 
              className="btn-secondary w-full py-2"
              onClick={() => logout()}
            >
              登出
            </button>
          </div>
        </div>

        {/* 学习统计和成就 */}
        <div className="card md:col-span-2 p-5">
          <h2 className="text-xl font-semibold mb-3 text-light">学习统计</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
            <div className="bg-dark-200 rounded-lg p-3">
              <p className="text-sm text-gray-400">总课程数</p>
              <p className="text-2xl font-bold text-light">{learningData.totalCourses}</p>
            </div>
            <div className="bg-dark-200 rounded-lg p-3">
              <p className="text-sm text-gray-400">已完成练习</p>
              <p className="text-2xl font-bold text-light">{learningData.completedExercises}/{learningData.totalExercises}</p>
            </div>
            <div className="bg-dark-200 rounded-lg p-3">
              <p className="text-sm text-gray-400">学习时长</p>
              <p className="text-2xl font-bold text-light">{learningData.totalLearningHours} 小时</p>
            </div>
          </div>

          {/* 成就系统（图标形式，支持滑动） */}
          <div className="mt-4">
            <h3 className="text-lg font-medium text-light mb-2">我的成就</h3>
            <div className="overflow-x-auto">
              <div className="flex space-x-5 min-w-max">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="flex flex-col items-center gap-1">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full bg-dark-200 flex items-center justify-center hover:bg-dark-300 transition-all duration-300 cursor-pointer">
                        <div className="text-3xl">{achievement.icon}</div>
                      </div>
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full opacity-0 hover:opacity-100 transition-all duration-300 bg-primary text-dark text-xs px-3 py-1 rounded-lg shadow-lg whitespace-nowrap">
                        {achievement.name}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 最近活动 */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-4 text-light">最近活动</h2>
        <div className="space-y-3">
          {recentActivities.map((activity) => (
            <Link key={activity.id} to={`/courses/${activity.id}`} className="flex items-start gap-3 p-3 bg-dark-200 rounded-lg hover:bg-dark-300 transition-all duration-300 cursor-pointer">
              <div className="text-2xl">
                {activity.type === 'course' ? '📚' : '💻'}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-light">{activity.title}</h3>
                <p className="text-sm text-gray-400">{activity.action}</p>
              </div>
              <div className="text-sm text-gray-500">{activity.time}</div>
            </Link>
          ))}
        </div>
      </div>



      {/* 学习进度详情 */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4 text-light">学习进度详情</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-300">
                <th className="text-left py-3 px-4 text-light">课程名称</th>
                <th className="text-left py-3 px-4 text-light">难度</th>
                <th className="text-left py-3 px-4 text-light">进度</th>
                <th className="text-left py-3 px-4 text-light">状态</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-dark-300 hover:bg-dark-200/50 cursor-pointer">
                <td className="py-3 px-4">
                  <Link to="/courses/1" className="text-light hover:text-primary transition-colors duration-300">Python基础入门</Link>
                </td>
                <td className="py-3 px-4"><span className="badge badge-beginner">入门</span></td>
                <td className="py-3 px-4">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '30%' }}></div>
                  </div>
                  <span className="text-sm text-gray-400">30%</span>
                </td>
                <td className="py-3 px-4 text-light">进行中</td>
              </tr>
              <tr className="border-b border-dark-300 hover:bg-dark-200/50 cursor-pointer">
                <td className="py-3 px-4">
                  <Link to="/courses/2" className="text-light hover:text-primary transition-colors duration-300">Python进阶编程</Link>
                </td>
                <td className="py-3 px-4"><span className="badge badge-intermediate">进阶</span></td>
                <td className="py-3 px-4">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '10%' }}></div>
                  </div>
                  <span className="text-sm text-gray-400">10%</span>
                </td>
                <td className="py-3 px-4 text-light">进行中</td>
              </tr>
              <tr className="hover:bg-dark-200/50 cursor-pointer">
                <td className="py-3 px-4">
                  <Link to="/courses/3" className="text-light hover:text-primary transition-colors duration-300">Python高级应用</Link>
                </td>
                <td className="py-3 px-4"><span className="badge badge-advanced">高级</span></td>
                <td className="py-3 px-4">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '0%' }}></div>
                  </div>
                  <span className="text-sm text-gray-400">0%</span>
                </td>
                <td className="py-3 px-4 text-light">未开始</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Profile