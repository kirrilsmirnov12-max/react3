import {
  NavLink,
  Navigate,
  Outlet,
  RouterProvider,
  createBrowserRouter,
  useLoaderData,
  useParams,
  useRouteLoaderData,
} from 'react-router-dom'
import './App.css'

async function reactLoader() {
  const response = await fetch('/reactCourse.json')
  return response.json()
}

function MainLayout() {
  return (
    <>
      <nav className="top-menu">
        <NavLink to="/react">React</NavLink>
        <NavLink to="/java">Java</NavLink>
        <NavLink to="/csharp">C#</NavLink>
      </nav>

      <Outlet />
    </>
  )
}

function ReactLayout() {
  const course = useLoaderData()

  return (
    <div className="page">
      <aside>
        {course.chapters.map((chapter) => (
          <div className="chapter" key={chapter.id}>
            <NavLink to={`/react/${chapter.id}`}>{chapter.title}</NavLink>

            {chapter.topics.map((topic) => (
              <NavLink className="topic" key={topic.id} to={`/react/${chapter.id}/${topic.id}`}>
                {topic.title}
              </NavLink>
            ))}
          </div>
        ))}
      </aside>

      <main>
        <Outlet />
      </main>
    </div>
  )
}

function ReactPage() {
  const course = useRouteLoaderData('react')
  const { chapterId, topicId } = useParams()

  if (!chapterId) {
    return (
      <>
        <h1>{course.title}</h1>
        <p>asdasd</p>
      </>
    )
  }

  const chapter = course.chapters.find((item) => item.id === chapterId)
  const topic = chapter?.topics.find((item) => item.id === topicId)
  const page = topic || chapter

  if (!page) {
    return <h1>Страница не найдена</h1>
  }

  return (
    <>
      <h1>{page.title}</h1>
      <p>{page.text}</p>
    </>
  )
}

function SimplePage({ title, text }) {
  return (
    <main className="simple-page">
      <h1>{title}</h1>
      <p>{text}</p>
    </main>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/react" replace /> },
      {
        path: 'react',
        id: 'react',
        element: <ReactLayout />,
        loader: reactLoader,
        children: [
          { index: true, element: <ReactPage /> },
          { path: ':chapterId', element: <ReactPage /> },
          { path: ':chapterId/:topicId', element: <ReactPage /> },
        ],
      },
      {
        path: 'java',
        element: (
          <SimplePage
            title="Java"
            text="asdasd"
          />
        ),
      },
      {
        path: 'csharp',
        element: <SimplePage title="C#" text="asdasd" />,
      },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
