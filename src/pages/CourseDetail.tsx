import { useParams, Link } from 'react-router-dom'

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>()

  // 模拟课程数据
  const course = {
    id: id,
    title: 'Python基础入门',
    description: '从零基础开始学习Python编程，掌握基本语法和编程思想。本课程适合完全的编程初学者，通过循序渐进的教学方法，帮助你快速入门Python编程。',
    level: 'beginner',
    lessons: 12,
    exercises: 36,
    learningObjectives: [
      '掌握Python基本语法和数据类型',
      '学习控制流和函数定义',
      '理解面向对象编程基础',
      '能够编写简单的Python程序',
      '掌握基本的调试技巧'
    ],
    targetAudience: '编程初学者、在校学生、职场人士',
    lessonsList: [
      { id: '1', title: 'Python简介', completed: true },
      { id: '2', title: '环境搭建', completed: true },
      { id: '3', title: '基本语法', completed: false },
      { id: '4', title: '数据类型', completed: false },
      { id: '5', title: '控制流', completed: false },
      { id: '6', title: '函数', completed: false },
      { id: '7', title: '列表和字典', completed: false },
      { id: '8', title: '文件操作', completed: false },
      { id: '9', title: '异常处理', completed: false },
      { id: '10', title: '模块和包', completed: false },
      { id: '11', title: '面向对象编程', completed: false },
      { id: '12', title: '综合项目', completed: false }
    ]
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* 课程信息 */}
        <div className="md:w-2/3">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-3xl font-bold">{course.title}</h1>
            <span className={`badge badge-${course.level}`}>
              {course.level === 'beginner' ? '入门' : course.level === 'intermediate' ? '进阶' : '高级'}
            </span>
          </div>
          <p className="text-gray-300 mb-6">{course.description}</p>
            
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-3 text-light">学习目标</h2>
                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  {course.learningObjectives.map((objective, index) => (
                    <li key={index}>{objective}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h2 className="text-xl font-semibold mb-3 text-light">适用人群</h2>
                <p className="text-gray-300">{course.targetAudience}</p>
              </div>
            
            <div className="flex gap-6">
              <div>
                <p className="text-sm text-gray-400">章节数</p>
                <p className="text-xl font-bold text-light">{course.lessons}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">练习数</p>
                <p className="text-xl font-bold text-light">{course.exercises}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* 课程进度 */}
        <div className="md:w-1/3">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">课程进度</h2>
            <div className="flex justify-center mb-6">
              <div className="relative w-40 h-40">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle 
                    cx="50" cy="50" r="45" 
                    fill="none" 
                    stroke="#e6e6e6" 
                    strokeWidth="8"
                  />
                  <circle 
                    cx="50" cy="50" r="45" 
                    fill="none" 
                    stroke="#10B981" 
                    strokeWidth="8"
                    strokeDasharray="283"
                    strokeDashoffset="198"
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold">25%</span>
                  <span className="text-sm text-gray-500">已完成</span>
                </div>
              </div>
            </div>
            <Link to={`/learn/${course.id}/3`} className="btn-primary w-full text-center">
              继续学习
            </Link>
          </div>
        </div>
      </div>
      
      {/* 章节列表 */}
      <div>
        <h2 className="text-2xl font-bold mb-6">章节列表</h2>
        <div className="space-y-3">
          {course.lessonsList.map((lesson) => (
            <Link 
              key={lesson.id} 
              to={`/learn/${course.id}/${lesson.id}`}
              className={`flex items-center justify-between p-4 rounded-lg ${lesson.completed ? 'bg-primary-900/30 border border-primary-700' : 'bg-dark-200 border border-dark-300'}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${lesson.completed ? 'bg-primary-800 text-primary-300' : 'bg-dark-300 text-dark-700'}`}>
                  {lesson.completed ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    lesson.id
                  )}
                </div>
                <span className="text-light">{lesson.title}</span>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CourseDetail