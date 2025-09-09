import { FaceMaskIcon, FirstAidIcon, PillIcon } from "@phosphor-icons/react"

function Home() {
    return (
        <div>
            <>
                <div className="bg-red-300 flex justify-center">
                    <div className="container grid grid-cols-2 text-white">
                        <div className="flex flex-col gap-4 items-center justify-center py-4">
                            <h2 className="text-5xl font-bold">
                                Seja Bem Vindo!
                            </h2>

                            <div className=" flex justify-around gap-4">
                                <div className="flex justify-center">
                                    <img
                                        src="https://media.istockphoto.com/id/1491276743/pt/foto/side-view-of-a-male-hands-searching-for-something-from-the-drawer-working-as-a-pharmacist.jpg?s=612x612&w=0&k=20&c=ueXc8UKz3WOobaYFguO7tC19sQpuNfAWBsy-L_eo8qU="
                                        alt="Imagem Página Home"
                                        className="rounded-full"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-6 justify-center items-center">
                            <PillIcon size={250} weight="bold" />
                            <FaceMaskIcon size={250} weight="bold" />
                            <FirstAidIcon size={250} weight="bold" />
                        </div>
                    </div>
                </div>
            </>
        </div>
    )
}

export default Home
