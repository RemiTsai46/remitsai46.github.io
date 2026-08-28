// component/Todo.jsx
function Todo(props) {
  return (
    <div className="card">
      {/* get incoming data from outside thru props */}
      <h2>{props.title}</h2>
      <div className="actions">
        <button className="btn">Delete</button>
      </div>
    </div>
  );
}
// 切記要 export，其他檔案才讀得到
export default Todo;