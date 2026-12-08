import {Link} from 'react-router-dom';
import {useState} from 'react';

export default function CardItem({card}){
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);

    return(
    <>
        <Link to={`/cards/${card.id}`}>
            <div className="relative w-full aspect-[3/4]
                    flex flex-col items-center
                    border border-gray-300 rounded-xl
                    py-[1rem]">
                {!isLoaded && !hasError && (
                    <div className="absolute inset-0 animate-pulse bg-gray-200 border border-gray-300 rounded-xl" />
                )}

                {hasError ? (
                    <div className="flex flex-cols items-center justify-center">
                        <div className="flex h-full items-center justify-center">
                            이미지 없음
                        </div>
                        <div id="namaTag" className="text-sm text-bold">
                            No.{card.card_no} {card.title}
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center">
                        <div className="m-[0.5rem] w-full m-auto flex justify-center items-center">
                            <img 
                                className="w-[80%] aspect-[3/4]" 
                                src={card.image_path} 
                                alt={card.title} 
                                loading="lazy" 
                                decoding="async"
                                onLoad={()=>setIsLoaded(true)}
                                onError={()=>setHasError(true)} />
                        </div>
                        {/* 팩 이름 + 카드 이름 */}
                        <div className="w-full mt-3 text-center">
                            <div className="text-xs text-gray-500">
                                {card.pack_name}
                            </div>

                            <div className="text-sm font-semibold mt-1">
                                No.{card.card_no} {card.title}
                            </div>
                        </div>
                    </div>
                )}
                
            </div>
        </Link>
        
    </>
    )
}