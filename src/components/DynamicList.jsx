import react from "react";
import Form from 'react-bootstrap/Form';

function DynamicList({onAnyChange, values}){
    const [datas, setDatas] = react.useState(values);
    const [count, setCount] = react.useState(0);

    const forms = [];
    for (let i = 0; i < count; ++i){
        forms.push(Form.Control);
    }
    return (
        <>
            {forms.map((V, i) => 
            <div className="d-flex gap-2 my-2" key={i}>
                <V value={datas[i] ?? ""} onChange={(e) => {datas[i] = e.target.value; setDatas([...datas]); onAnyChange(datas);}}/>
                <button type="button" className="btn btn-danger" onClick={() => {datas.splice(i, 1); setDatas(datas); onAnyChange(datas); setCount(count - 1);}}>-</button>
            </div>
            )}
            <button className="btn btn-success" onClick={function(){setCount(count + 1);}}>+</button>
        </>
    )
}

export default DynamicList;