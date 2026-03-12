document.getElementById('btn').addEventListener('click', async () => {
    try {
        const response = await fetch('/api')
        const data = await response.json()
        
        if (data.message === 'Запрос прошёл успешно') {
            console.log('Запрос прошёл успешно')
        }
    } catch (error) {
        console.log('Ошибка:', error)
    }
})