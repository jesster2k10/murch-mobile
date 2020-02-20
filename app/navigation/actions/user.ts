import {navigate} from 'navigation/service'
import {routes} from 'navigation/routes'

const goToUser = (user: any) => {
  navigate(routes.main.user, {
    screen: routes.user.page,
    params: {
      user,
      userId: user.id,
    },
  })
}

const goToFollowing = (user: any) => {
  navigate(routes.main.user, {
    screen: routes.user.following,
    params: {
      user,
      userId: user.id,
    },
  })
}

export default {goToUser, goToFollowing}
