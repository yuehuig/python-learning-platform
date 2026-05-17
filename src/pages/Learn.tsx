import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'

const Learn = () => {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>()
  const navigate = useNavigate()
  const [code, setCode] = useState('print("Hello, Python!")')
  const [output, setOutput] = useState('')
  const [isRunning, setIsRunning] = useState(false)

  // 模拟课程和章节数据
  const lessons = [
    {
      id: '1',
      title: 'Python简介',
      content: `# Python简介

Python是一种高级、解释型、通用的编程语言。它的设计哲学强调代码的可读性，使用显著的缩进。

## 什么是Python？
Python是由Guido van Rossum于1991年首次发布的。它是一种多范式语言，支持面向对象、命令式和函数式编程。

## Python的特点
- **简单易学**：语法简洁清晰
- **免费开源**：可以自由使用和分发
- **跨平台**：可以在Windows、Mac和Linux上运行
- **丰富的库**：拥有大量的标准库和第三方库

\`\`\`python
# 第一个Python程序
print("Hello, World!")
\`\`\`
`,
      exercise: {
        title: '练习：打印Hello',
        description: '编写一个程序，打印"Hello, Python!"',
        difficulty: 'easy',
        solution: `print("Hello, Python!")`
      }
    },
    {
      id: '2',
      title: '环境搭建',
      content: `# 环境搭建

在开始学习Python之前，我们需要先搭建好开发环境。

## 1. 安装Python

### Windows
1. 访问 python.org 下载Python
2. 运行安装程序，记得勾选"Add Python to PATH"
3. 完成安装

### Mac
Mac通常预装了Python，可以使用终端检查：
\`\`\`bash
python3 --version
\`\`\`

### Linux
使用包管理器安装：
\`\`\`bash
sudo apt-get install python3
\`\`\`

## 2. 编写第一个程序
创建一个名为 hello.py 的文件：
\`\`\`python
print("我的第一个Python程序")
\`\`\`
`,
      exercise: {
        title: '练习：检查Python版本',
        description: '编写程序打印Python的版本号',
        difficulty: 'easy',
        solution: `import sys
print("Python版本:", sys.version)`
      }
    },
    {
      id: '3',
      title: '基本语法',
      content: `# Python基本语法

Python是一种简单易学的编程语言，它的语法非常直观。下面是一些基本语法规则：

## 1. 变量
在Python中，变量不需要声明类型，可以直接赋值：

\`\`\`python
x = 5  # 整数
name = "Alice"  # 字符串
is_student = True  # 布尔值
\`\`\`

## 2. 控制流

### if语句
\`\`\`python
if x > 0:
    print("x是正数")
elif x < 0:
    print("x是负数")
else:
    print("x是零")
\`\`\`

### for循环
\`\`\`python
for i in range(5):
    print(i)
\`\`\`

## 3. 函数
\`\`\`python
def greet(name):
    return f"Hello, {name}!"

print(greet("World"))
\`\`\`
`,
      exercise: {
        title: '练习：计算斐波那契数列',
        description: '编写一个函数，计算斐波那契数列的第n项。斐波那契数列的定义是：F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2)',
        difficulty: 'medium',
        solution: `def fibonacci(n):
    if n == 0:
        return 0
    elif n == 1:
        return 1
    else:
        return fibonacci(n-1) + fibonacci(n-2)

# 测试
print(fibonacci(10))`
      }
    },
    {
      id: '4',
      title: '数据类型',
      content: `# 数据类型

Python有多种内置数据类型，让我们来了解它们。

## 1. 基本数据类型

### 数字类型
\`\`\`python
# 整数
age = 25

# 浮点数
price = 19.99

# 复数
complex_num = 1 + 2j
\`\`\`

### 字符串
\`\`\`python
name = "Python"
greeting = '你好'
multi_line = """这是
多行
字符串"""
\`\`\`

### 布尔值
\`\`\`python
is_active = True
is_checked = False
\`\`\`

## 2. 容器类型

### 列表
\`\`\`python
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", True]
\`\`\`

### 字典
\`\`\`python
person = {
    "name": "张三",
    "age": 25,
    "city": "北京"
}
\`\`\`
`,
      exercise: {
        title: '练习：列表操作',
        description: '创建一个包含5个数字的列表，然后打印出列表中的最大值和最小值',
        difficulty: 'medium',
        solution: `numbers = [3, 7, 2, 9, 5]
print("最大值:", max(numbers))
print("最小值:", min(numbers))`
      }
    }
  ]

  // 获取当前章节
  const currentIndex = lessons.findIndex(lesson => lesson.id === lessonId)
  const currentLesson = lessons[currentIndex] || lessons[0]

  // 上一章导航
  const goToPrev = () => {
    if (currentIndex > 0) {
      navigate(`/learn/${courseId || '1'}/${lessons[currentIndex - 1].id}`)
    }
  }

  // 下一章导航
  const goToNext = () => {
    if (currentIndex < lessons.length - 1) {
      navigate(`/learn/${courseId || '1'}/${lessons[currentIndex + 1].id}`)
    }
  }

  // 模拟运行代码
  const runCode = () => {
    setIsRunning(true)
    setTimeout(() => {
      // 模拟Python代码执行
      let result = ''
      
      // 解析代码，模拟print语句
      const lines = code.split('\n')
      for (const line of lines) {
        const printMatch = line.match(/print\((.+?)\)/)
        if (printMatch) {
          // 提取print语句中的内容
          let content = printMatch[1]
          // 去除引号
          content = content.replace(/^['"]|['"]$/g, '')
          result += content + '\n'
        }
      }
      
      // 如果没有print语句，显示默认消息
      if (result === '') {
        result = '代码执行完成'
      }
      
      setOutput(result)
      setIsRunning(false)
    }, 1000)
  }

  // 模拟提交练习
  const submitExercise = () => {
    setIsRunning(true)
    setTimeout(() => {
      // 根据当前练习显示不同的成功消息
      let successMessage = ''
      
      if (currentLesson.id === '1') {
        successMessage = '练习通过！你成功打印了"Hello, Python!"'
      } else if (currentLesson.id === '2') {
        successMessage = '练习通过！你成功检查了Python版本。'
      } else if (currentLesson.id === '3') {
        successMessage = '练习通过！你的代码正确计算了斐波那契数列。'
      } else if (currentLesson.id === '4') {
        successMessage = '练习通过！你成功操作了列表并找到了最大值和最小值。'
      } else {
        successMessage = '练习通过！你的代码正确完成了任务。'
      }
      
      setOutput(successMessage)
      setIsRunning(false)
    }, 1000)
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-light">{currentLesson.title}</h1>
        <div className="flex gap-2">
          <button 
            className="btn-secondary"
            onClick={goToPrev}
            disabled={currentIndex === 0}
          >
            上一章
          </button>
          <button 
            className="btn-primary"
            onClick={goToNext}
            disabled={currentIndex === lessons.length - 1}
          >
            下一章
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 课程内容 */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4 text-light">学习内容</h2>
          <div className="prose max-w-none prose-invert">
            <ReactMarkdown
              components={{
                h1: ({ ...props }) => <h1 className="text-2xl font-bold text-light mb-4 mt-6" {...props} />,
                h2: ({ ...props }) => <h2 className="text-xl font-semibold text-light mb-3 mt-5" {...props} />,
                h3: ({ ...props }) => <h3 className="text-lg font-medium text-light mb-2 mt-4" {...props} />,
                p: ({ ...props }) => <p className="text-gray-300 mb-4" {...props} />,
                ul: ({ ...props }) => <ul className="list-disc list-inside text-gray-300 mb-4 space-y-1" {...props} />,
                ol: ({ ...props }) => <ol className="list-decimal list-inside text-gray-300 mb-4 space-y-1" {...props} />,
                code: ({ className, children, ...props }) => {
                  const match = /language-(\w+)/.exec(className || '');
                  return match ? (
                    <pre className="bg-dark-100 p-4 rounded-lg overflow-x-auto mb-4">
                      <code className={className} {...props}>{children}</code>
                    </pre>
                  ) : (
                    <code className="bg-dark-200 px-2 py-1 rounded text-primary-300 font-mono text-sm" {...props}>{children}</code>
                  );
                },
                pre: ({ ...props }) => <pre className="bg-dark-100 p-4 rounded-lg overflow-x-auto mb-4" {...props} />,
              }}
            >
              {currentLesson.content}
            </ReactMarkdown>
          </div>
        </div>

        {/* 代码编辑器 */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4 text-light">代码编辑器</h2>
          <div className="space-y-4">
            <div className="bg-dark-100 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-primary-500"></div>
                <span className="text-light text-sm ml-2">script.py</span>
              </div>
              <div className="relative">
                <textarea
                  className="w-full h-64 bg-dark-100 text-light font-mono p-2 resize-none focus:outline-none z-10 relative"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
              </div>
            </div>
            <div className="bg-dark-100 rounded-lg p-4 min-h-24">
              <h3 className="text-sm font-semibold mb-2 text-light">运行结果</h3>
              <pre className="text-light whitespace-pre-wrap">{output}</pre>
            </div>
            <div className="flex gap-3">
              <button 
                className="btn-primary flex-1"
                onClick={runCode}
                disabled={isRunning}
              >
                {isRunning ? '运行中...' : '运行代码'}
              </button>
              <button 
                className="btn-secondary flex-1"
                onClick={submitExercise}
                disabled={isRunning}
              >
                {isRunning ? '提交中...' : '提交练习'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 练习部分 */}
      <div className="card">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-semibold text-light">{currentLesson.exercise.title}</h2>
          <span className={`badge ${currentLesson.exercise.difficulty === 'easy' ? 'badge-beginner' : currentLesson.exercise.difficulty === 'medium' ? 'badge-intermediate' : 'badge-advanced'}`}>
            {currentLesson.exercise.difficulty === 'easy' ? '简单' : currentLesson.exercise.difficulty === 'medium' ? '中等' : '困难'}
          </span>
        </div>
        <p className="text-gray-300 mb-6">{currentLesson.exercise.description}</p>
        <div className="bg-dark-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold mb-2 text-light">提示</h3>
          <p className="text-gray-300">
            {currentLesson.exercise.difficulty === 'easy' ? 
              '使用print()函数来打印输出内容。' : 
              currentLesson.exercise.difficulty === 'medium' ? 
              '尝试使用函数或循环来解决这个问题。' : 
              '这是一个较复杂的问题，需要仔细思考算法和实现。'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Learn