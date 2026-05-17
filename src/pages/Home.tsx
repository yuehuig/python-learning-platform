import { Link } from 'react-router-dom'

const Home = () => {
  // 模拟课程数据
  const courses = [
    {
      id: '1',
      title: 'Python基础入门',
      description: '从零基础开始学习Python编程，掌握基本语法和编程思想',
      level: 'beginner',
      progress: 30
    },
    {
      id: '2',
      title: 'Python进阶编程',
      description: '深入学习Python面向对象编程、异常处理和模块开发',
      level: 'intermediate',
      progress: 10
    },
    {
      id: '3',
      title: 'Python高级应用',
      description: '学习Python高级特性、装饰器、生成器和并发编程',
      level: 'advanced',
      progress: 0
    }
  ]

  // 模拟学习进度数据
  const progressData = {
    totalCourses: 3,
    completedCourses: 0,
    inProgressCourses: 2,
    totalExercises: 45,
    completedExercises: 12
  }

  return (
    <div className="space-y-16">
      {/* 英雄区 */}
      <Link to="/courses" className="block">
        <section className="bg-primary text-dark rounded-xl p-12 md:p-20 hover:bg-primary/90 transition-all duration-300 cursor-pointer">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              沉浸式学习Python编程
            </h1>
            <p className="text-lg md:text-xl mb-8 opacity-90">
              从入门到精通，通过互动练习和实时反馈，快速掌握Python编程技能
            </p>
          </div>
        </section>
      </Link>

      {/* 学习进度概览 */}
      <section className="card">
        <h2 className="text-2xl font-bold mb-6">学习进度</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-dark-200 rounded-lg p-4">
            <p className="text-sm text-gray-400">总课程数</p>
            <p className="text-2xl font-bold text-light">{progressData.totalCourses}</p>
          </div>
          <div className="bg-dark-200 rounded-lg p-4">
            <p className="text-sm text-gray-400">已完成课程</p>
            <p className="text-2xl font-bold text-light">{progressData.completedCourses}</p>
          </div>
          <div className="bg-dark-200 rounded-lg p-4">
            <p className="text-sm text-gray-400">进行中课程</p>
            <p className="text-2xl font-bold text-light">{progressData.inProgressCourses}</p>
          </div>
          <div className="bg-dark-200 rounded-lg p-4">
            <p className="text-sm text-gray-400">已完成练习</p>
            <p className="text-2xl font-bold text-light">{progressData.completedExercises}/{progressData.totalExercises}</p>
          </div>
        </div>
      </section>

      {/* 课程分类 */}
      <section>
        <h2 className="text-2xl font-bold mb-6">推荐课程</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="card">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold">{course.title}</h3>
                <span className={`badge badge-${course.level}`}>
                  {course.level === 'beginner' ? '入门' : course.level === 'intermediate' ? '进阶' : '高级'}
                </span>
              </div>
              <p className="text-gray-300 mb-4">{course.description}</p>
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-400 mb-1">
                  <span>学习进度</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
              <Link to={`/courses/${course.id}`} className="btn-primary w-full text-center">
                继续学习
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home