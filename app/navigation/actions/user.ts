import {navigate, push} from 'navigation/service'
import {routes} from 'navigation/routes'

const goToUser = (user: any) => {
  navigate(routes.main.user, {
    screen: routes.user.page,
    params: {
      user,
      userId: user.id || user?._id || user.__id,
    },
  })
}

const pushToUser = (user: any) => {
  push(routes.main.user, {
    screen: routes.user.page,
    params: {
      user,
      userId: user.id || user?._id || user.__id,
    },
  })
}

const goToFollowing = (user: any) => {
  navigate(routes.main.user, {
    screen: routes.user.following,
    params: {
      user,
      userId: user.id || user?._id || user.__id,
    },
  })
}

const goToEditProfile = () => {
  return navigate(routes.modals.editProfile, {})
}

export default {goToUser, goToFollowing, pushToUser, goToEditProfile}
