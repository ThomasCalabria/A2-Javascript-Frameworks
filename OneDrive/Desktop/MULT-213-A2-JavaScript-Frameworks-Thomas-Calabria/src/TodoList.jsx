export function TodoList(props) {
    return (
        <section>
            <h2>Tasks:</h2>
            <ul id="todo-list" name="todo-list" text="todo-list">
                {props.todos.map((todo) => (
                    <li key={todo.id} style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                        <input type="checkbox" checked={todo.completed} readOnly />
                        {todo.text}
                    </li>
                ))}
            </ul>
            <button type="button">Remove completed items</button>
        </section>
    );
}