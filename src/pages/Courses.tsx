import { useState } from 'react'
import { Link } from 'react-router-dom'

const Courses = () => {
  const [activeLevel, setActiveLevel] = useState('all')

  // 模拟课程数据
  const courses = [
    {
      id: '1',
      title: 'Python基础入门',
      description: '从零基础开始学习Python编程，掌握基本语法和编程思想',
      level: 'beginner',
      lessons: 12,
      exercises: 36
    },
    {
      id: '2',
      title: 'Python进阶编程',
      description: '深入学习Python面向对象编程、异常处理和模块开发',
      level: 'intermediate',
      lessons: 15,
      exercises: 45
    },
    {
      id: '3',
      title: 'Python高级应用',
      description: '学习Python高级特性、装饰器、生成器和并发编程',
      level: 'advanced',
      lessons: 10,
      exercises: 30
    },
    {
      id: '4',
      title: 'Python数据分析',
      description: '使用Python进行数据处理、分析和可视化',
      level: 'intermediate',
      lessons: 14,
      exercises: 42
    },
    {
      id: '5',
      title: 'Python web开发',
      description: '使用Python框架如Flask或Django开发Web应用',
      level: 'advanced',
      lessons: 16,
      exercises: 48
    },
    {
      id: '6',
      title: 'Python自动化测试',
      description: '学习使用Python进行自动化测试和测试驱动开发',
      level: 'intermediate',
      lessons: 12,
      exercises: 36
    }
  ]

  const filteredCourses = activeLevel === 'all' 
    ? courses 
    : courses.filter(course => course.level === activeLevel)

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">课程列表</h1>
      
      {/* 筛选器 */}
      <div className="flex flex-wrap gap-3">
        <button 
          className={`px-4 py-2 rounded-full ${activeLevel === 'all' ? 'bg-primary text-white' : 'bg-white text-dark border border-gray-300'}`}
          onClick={() => setActiveLevel('all')}
        >
          全部
        </button>
        <button 
          className={`px-4 py-2 rounded-full ${activeLevel === 'beginner' ? 'bg-primary text-white' : 'bg-white text-dark border border-gray-300'}`}
          onClick={() => setActiveLevel('beginner')}
        >
          入门
        </button>
        <button 
          className={`px-4 py-2 rounded-full ${activeLevel === 'intermediate' ? 'bg-primary text-white' : 'bg-white text-dark border border-gray-300'}`}
          onClick={() => setActiveLevel('intermediate')}
        >
          进阶
        </button>
        <button 
          className={`px-4 py-2 rounded-full ${activeLevel === 'advanced' ? 'bg-primary text-white' : 'bg-white text-dark border border-gray-300'}`}
          onClick={() => setActiveLevel('advanced')}
        >
          高级
        </button>
      </div>

      {/* 课程列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div key={course.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold">{course.title}</h3>
              <span className={`badge badge-${course.level}`}>
                {course.level === 'beginner' ? '入门' : course.level === 'intermediate' ? '进阶' : '高级'}
              </span>
            </div>
            <p className="text-gray-600 mb-4">{course.description}</p>
            <div className="flex justify-between text-sm text-gray-500 mb-4">
              <span>{course.lessons} 章节</span>
              <span>{course.exercises} 练习</span>
            </div>
            <Link to={`/courses/${course.id}`} className="btn-primary w-full text-center">
              查看课程
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Courses