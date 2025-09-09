import { FacebookLogoIcon, InstagramLogoIcon, WhatsappLogoIcon } from "@phosphor-icons/react"

function Footer() {
    return (
        <>
            <div className="flex justify-center bg-red-600 text-white">
                <div className="container flex flex-col items-center py-3">
                    <p className="text-xl font-bold">
                        DrogaFarm | Compromisso com seu bem estar!
                    </p>

                    <p className="text-lg">
                        Acesse nossas redes sociais
                    </p>

                    <div className="flex gap-2">
                        <WhatsappLogoIcon size={48} weight="bold" />
                        <InstagramLogoIcon size={48} weight="bold" />
                        <FacebookLogoIcon size={48} weight="bold" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer