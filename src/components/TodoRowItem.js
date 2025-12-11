function TodoRowItem(props){
//     const rowNumber = 1
//     const rowDescription = "Feed Dog"
//     const rowAssigned = "Eric"
    return (
        <>
            <tr>
                <th scope='row'>{props.rowNumber}</th>
                <td>{props.rowDescription}</td>
                <td>{props.rowAssigned}</td>
                <td><button className = 'btn btn-primary' onClick={() => props.deleteTodo(props.rowNumber)}>Delete</button></td>
            </tr>

        </>

    )
}

export default TodoRowItem;
