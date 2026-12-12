import { Fragment } from "react";

export const DoneList = ({records, doneList, deleteActivity}) => {
    
    console.log(doneList);
    // console.log(doneList[0].title);
    return (
        <>
            {doneList.map((doneElement) => (
                <Fragment key={doneElement.id}> 
                    <div key={doneElement.id}>{doneElement.title}-{doneElement.time}時間
                        <button onClick={() => deleteActivity(doneElement.id)}>×</button>
                    </div>
                </Fragment>
            ))}
            {records.map((record) => ( 
                <div key={record.title}>{record.title}-{record.time}時間</div>
            ))}
        </>
    );
};