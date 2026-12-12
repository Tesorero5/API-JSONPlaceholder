import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Users from './pages/Users.jsx'
import UserDetail from './pages/UserDetail.jsx'
import Posts from './pages/Posts.jsx'
import PostCreate from './pages/PostCreate.jsx'
import PostEdit from './pages/PostEdit.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserDetail />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/new" element={<PostCreate />} />
        <Route path="/posts/:id/edit" element={<PostEdit />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
