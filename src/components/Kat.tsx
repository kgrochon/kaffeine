import KatImg from "./images/kat.svg";

interface KatProps {
    docWidth: number;
    left?: number;
}
export const Kat = ({ docWidth, left }: KatProps) => {
    if (!left) return null;
    return (
        <div className="kat" style={{left: left}}>
            <img className="head" src={KatImg} alt="Kat Body" />
            {docWidth > 200 ? 
            (<>
                <div className="body"> </div>
                    <div className="right-arm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="42" height="143" viewBox="0 0 42 143" fill="none">
                        <path d="M39 1L3.5 110.5L37 127.5L28 141" stroke="#E34944" strokeWidth="5"/>
                    </svg>
                    </div>
                    <div className="left-arm">
                    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="151" viewBox="0 0 64 151" fill="none">
                        <path d="M3 148L57 89V15L61 1" stroke="#E34944" strokeWidth="6"/>
                    </svg>
                </div>
            </>) : null}
        </div>
    )
}