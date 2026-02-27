import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import images from '@/constants/images'
import icons from '@/constants/icons'
import { login } from '@/lib/appwrite'
import { useGlobalContext } from '@/lib/global-provider'
import { Redirect } from 'expo-router'

const SignIn = () => {
  const { refetch, loading, isLogged } = useGlobalContext()
  if(isLogged) return <Redirect href='/' />
  

  const handleLogin = async () => {
    const result = await login()
    if(result) {
      // Navigate to the main app screen or show a success message
      refetch()
      
    } else {
      // Show an error message
      console.log("login error");
      
    }
  }
  return (
    <SafeAreaView className='bg-white h-full'>
      <ScrollView contentContainerClassName='h-full'>
        <Image source={images.onboarding} className='w-full h-4/6' resizeMode='contain' />
        <View className='px-10'>
          <Text className='text-3xl text-center font-rubik-bold'>Welcome Back!</Text>
          <Text className='font-rubik text-base text-center mt-4 text-gray-500'>
            Sign in to your account to continue
          </Text>

          <Text className='text-lg font-rubik text-black-200 text-center mt-12'>
            Login to Estate with Google
          </Text>
          <TouchableOpacity
            className='flex-row items-center justify-center mt-4 bg-gray-100 py-3 rounded-lg'
            onPress={handleLogin}
          >
            <Image source={icons.google} className='w-6 h-6 mr-2' />
            <Text className='text-base font-rubik text-gray-700'>Sign in with Google</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SignIn
