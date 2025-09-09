import Card from "@/components/card"

const main = () => {
    return (
        <div className="max-w-7xl py-6 pb-20 px-4  mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
            </div>
        </div>
    )
}

export default main