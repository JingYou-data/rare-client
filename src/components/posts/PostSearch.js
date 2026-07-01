import { useEffect, useRef, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { searchPosts } from "../../managers/PostManager"

export const PostSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [posts, setPosts] = useState([])
  const q = searchParams.get("q") || ""
  const author = searchParams.get("author") || ""
  const qRef = useRef()
  const authorRef = useRef()

  useEffect(() => {
    if (q || author) {
      searchPosts({ q, author }).then(setPosts)
    } else {
      setPosts([])
    }
  }, [q, author])

  const handleSearch = (e) => {
    e.preventDefault()
    const params = {}
    if (qRef.current.value) params.q = qRef.current.value
    if (authorRef.current.value) params.author = authorRef.current.value
    setSearchParams(params)
  }

  return (
    <div className="container mt-4">
      <form onSubmit={handleSearch} className="mb-4">
        <div className="field is-grouped">
          <div className="control is-expanded">
            <input className="input" type="text" placeholder="Search by title" defaultValue={q} ref={qRef} />
          </div>
          <div className="control is-expanded">
            <input className="input" type="text" placeholder="Search by author" defaultValue={author} ref={authorRef} />
          </div>
          <div className="control">
            <button className="button is-primary" type="submit">Search</button>
          </div>
        </div>
      </form>
      <h2 className="title is-4">Search results</h2>
      {posts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        <table className="table is-fullwidth is-striped">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Published</th>
            </tr>
          </thead>
          <tbody>
            {posts.map(post => (
              <tr key={post.id}>
                <td><Link to={`/posts/${post.id}`}>{post.title}</Link></td>
                <td>{post.user.username}</td>
                <td>{post.publication_date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
