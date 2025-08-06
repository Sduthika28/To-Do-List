import React, { useState } from 'react';
import "../App.css";

const List = () => {
    const [list, setList] = useState([]);
    const [strickenItems, setStrickenItems] = useState([]);

    const handleAdd = () => {
        const val = document.getElementById("item").value;
        setList(prevItem => [...prevItem, val]);
        document.getElementById("item").value = "";
    };

    const handleRemove = (index) => {
        setList(list.filter((_, i) => i !== index));
        setStrickenItems(strickenItems.filter(i => i !== index));
    };

    const handleDoubleClick = (index) => {
        if (strickenItems.includes(index)) {
            setStrickenItems(strickenItems.filter(i => i !== index));
        } else {
            setStrickenItems([...strickenItems, index]);
        }
    };

    const moveUp = (index) => {
        if (index > 0) {
            const newList = [...list];
            [newList[index], newList[index - 1]] = [newList[index - 1], newList[index]];
            setList(newList);
        }
    };

    const moveDown = (index) => {
        if (index < list.length - 1) {
            const newList = [...list];
            [newList[index], newList[index + 1]] = [newList[index + 1], newList[index]];
            setList(newList);
        }
    };

    return (
        <div className="container">
            <h1 className='title'>TO DO LIST</h1>
            <ol className='list'>
                {list.map((item, index) => (
                    <li
                        key={index}
                        onDoubleClick={() => handleDoubleClick(index)}
                        style={{ textDecoration: strickenItems.includes(index) ? 'line-through' : 'none' }}
                    >
                        {item}
                        <div className="btns">
                            <button onClick={() => moveUp(index)} className='move'>⬆</button>
                            <button onClick={() => moveDown(index)} className='move'>⬇</button>
                            <button onClick={() => handleRemove(index)} className='x-btn'>X</button>
                        </div>
                    </li>
                ))}
            </ol>
            <input type="text" name="text" id="item" placeholder='Enter notes'/>
            <button onClick={handleAdd} className='addbtn'>Add</button>
        </div>
    );
};

export default List;