export const DoneList = ({records, doneList}) => {
    
    console.log(doneList);
    // console.log(doneList[0].title);
    return (
        <>
            {doneList.map((doneElement) => ( 
                <div key={doneElement.id}>{doneElement.title}-{doneElement.time}時間</div>
            ))}
            {records.map((record) => ( 
                <div key={record.title}>{record.title}-{record.time}時間</div>
            ))}
        </>
    );
};