import {navigate} from 'navigation/service'
import {routes} from 'navigation/routes'

const goToChat = (chat: any) => {
  navigate(routes.main.chat, {
    chat,
    chatId: chat?.id,
  })
}

export default {goToChat}
