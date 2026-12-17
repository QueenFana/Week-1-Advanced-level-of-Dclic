
function Promotion ({nom}){
    if(!nom){
        return(
            <h1>
                Rejoignez le programme D-CLIC de l’OIF pour développer vos compétences numériques !
            </h1>
        )
    }else{
        return (
            <h2>
                Bonjour <h1 className="salutation">{nom},</h1> découvrez la formation D-CLIC!
            </h2>
        ) 
    }
}

export default Promotion;