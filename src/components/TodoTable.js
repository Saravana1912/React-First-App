import TodoColItem from "./TodoColItem"
import TodoRowItem from "./TodoRowItem"

function TodoTable(props) {
    return (
        <>
            <div className='card-header'>
                Todo's
            </div>
            <div className='card-body'>
                <table className='table table-hover'>
                    <thead>
                        <TodoColItem />
                    </thead>
                    <tbody>
                        {
                            props.todoList.map(todo =>
                                <TodoRowItem key = {todo.rowNumber}
                                    rowNumber={todo.rowNumber}
                                    rowDescription={todo.rowDescription}
                                    rowAssigned={todo.rowAssigned}
                                    deleteTodo={props.deleteTodo}
                                />

                            )
                        }
                        {/*
                        <TodoRowItem rowNumber={props.todoList[0].rowNumber} rowDescription={props.todoList[0].rowDescription} rowAssigned={props.todoList[0].rowAssigned} />
                        <TodoRowItem rowNumber={props.todoList[1].rowNumber} rowDescription={props.todoList[1].rowDescription} rowAssigned={props.todoList[1].rowAssigned} />
                        <TodoRowItem rowNumber={props.todoList[2].rowNumber} rowDescription={props.todoList[2].rowDescription} rowAssigned={props.todoList[2].rowAssigned} />
                         */}

                    </tbody>
                </table>
            </div>

        </>
    )

}
export default TodoTable
