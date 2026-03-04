import { settings } from '@/constants/data'
import icons from '@/constants/icons'
import { logout } from '@/lib/appwrite'
import { useGlobalContext } from '@/lib/global-provider'
import React from 'react'
import { Alert, Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

interface SettingItemProps {
  title: string
  icon: any
  onPress?: () => void
  textStyle?: any
  showArrow?: boolean
}

const SettingItem = ({ title, icon, onPress, textStyle, showArrow }: SettingItemProps) => (
  <TouchableOpacity onPress={onPress} className='flex-row items-center gap-4 mb-5'>
    <View className='size-10 rounded-full flex items-center justify-center'>
      <Image source={icon} className='size-6 tint-white'></Image>
    </View>
    <Text className={`font-rubik-medium ${textStyle}`}>{title}</Text>
    {showArrow && (
      <Image source={icons.rightArrow} className='size-4 tint-black-200 absolute right-0' />
    )}
  </TouchableOpacity>
)

const Profile = () => {
  const { user, refetch } = useGlobalContext()
  const handleLogout = async () => {
    const result = await logout()
    if (result) {
      Alert.alert('Success', 'You have been logged out successfully.')
      refetch()
    } else {
      Alert.alert('Error', 'An error occurred while logging out. Please try again.')
    }
  }

  return (
    <SafeAreaView className='h-full bg-white'>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName='pb-32 px-7'>
        <View className='flex flex-row items-center justify-between mt-5'>
          <Text className='text-2xl font-rubik-bold'>Profile</Text>
          <Image source={icons.bell} className='size-5'></Image>
        </View>
        <View className='flex-row justify-center flex mt-5'>
          <View className='flex flex-col items-center'>
            <Image source={{ uri: user?.avatar }} className='size-44 relative rounded-full'></Image>
            <TouchableOpacity className='absolute bottom-10 right-2 size-10 rounded-full flex items-center justify-center'>
              <Image source={icons.edit} className='size-9 tint-white'></Image>
            </TouchableOpacity>
            <Text className='text-2xl font-rubik-medium mt-3'>{user?.name}</Text>
          </View>
        </View>
        <View className='flex flex-col mt-10'>
          {settings.map((setting, index) => (
            <SettingItem key={index} {...setting} showArrow />
          ))}
          <SettingItem
            title='Logout'
            icon={icons.logout}
            textStyle='text-red-500'
            onPress={handleLogout}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Profile
