interface Props {
    title: string;
    text?: string;
}


export const CustomHeader = ({title,text} : Props) => {
    return (
        <>
            <div className="content-center">
            <h1>{title}</h1>
            {
                text &&(
                    <p>{text}</p>        
                ) 
            }
            
        </div>
        </>
    )
}