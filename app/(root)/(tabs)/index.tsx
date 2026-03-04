import { Cards, FeaturedCard } from '@/components/Cards'
import Filter from '@/components/Filter'
import NoResults from '@/components/NoResult'
import Search from '@/components/Search'
import icons from '@/constants/icons'
import images from '@/constants/images'
import { getLatestProperties, getProperties } from '@/lib/appwrite'
import { useGlobalContext } from '@/lib/global-provider'
import seed from '@/lib/seed'
import { useAppwrite } from '@/lib/useAppwrite'
import { router, useLocalSearchParams } from 'expo-router'
import { useEffect } from 'react'
import {
  ActivityIndicator,
  Button,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Index() {
  const { user } = useGlobalContext()
  const params = useLocalSearchParams<{ query?: string; filter?: string }>()
  const { data: latestProperties, loading: latestPropertiesLoading } = useAppwrite({
    fn: getLatestProperties,
  })

  const { data, loading, refetch } = useAppwrite({
    fn: getProperties,
    params: {
      query: params.query,
      filter: params.filter,
      limit: 6,
    },
    skip: true,
  })

  useEffect(() => {
    refetch({
      filter: params.filter,
      query: params.query,
      limit: 6,
    })
  }, [params.query, params.filter])

  const handleCardPress = (propertyId: string) => {
    router.push(`/properties/${propertyId}`)
  }

  return (
    <SafeAreaView className='bg-white h-full'>
      <Button title='Seed' onPress={seed} />
      <FlatList
        data={data}
        renderItem={({ item }) => <Cards item={item} onPress={() => handleCardPress(item.$id)} />}
        keyExtractor={item => item.$id.toString()}
        numColumns={2}
        contentContainerClassName='pb-32'
        columnWrapperClassName='flex gap-5 px-5'
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={loading ? <ActivityIndicator className='text-primary-300' size={'large'} /> : <NoResults />}
        ListHeaderComponent={
          <View className='px-5'>
            <View className='flex flex-row items-center justify-between mt-5'>
              <View className='flex flex-row items-center w-full'>
                <Image source={{ uri: user?.avatar }} className='size-12 rounded-full' />
                <View className='flex flex-col items-start ml-2 justify-center'>
                  <Text className='text-xs font-rubik text-black-100'>Good morning</Text>
                  <Text className='text-lg font-rubik-bold text-black-100'>{user?.name}</Text>
                </View>
                <Image source={icons.bell} className='size-6 ml-auto' />
              </View>
            </View>
            <Search />
            <View className='my-5'>
              <View className='flex flex-row items-center justify-between'>
                <Text className='text-xl font-rubik-bold text-black-300'>Featured</Text>
                <TouchableOpacity>
                  <Text className='text-sm font-rubik-medium text-primary-300'>See all</Text>
                </TouchableOpacity>
              </View>
              {latestPropertiesLoading ? (
                <ActivityIndicator className='text-primary-300' size={'large'} />
              ) : !latestProperties || latestProperties.length === 0 ? (
                <NoResults />
              ) : (
                <FlatList
                  data={latestProperties}
                  renderItem={({ item }) => (
                    <FeaturedCard item={item} onPress={() => handleCardPress(item.$id)} />
                  )}
                  keyExtractor={item => item.$id.toString()}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerClassName='py-4 gap-4'
                  bounces={false}
                />
              )}
            </View>
            <View className='flex flex-row items-center justify-between'>
              <Text className='text-xl font-rubik-bold text-black-300'>Our Recommendation</Text>
              <TouchableOpacity>
                <Text className='text-sm font-rubik-medium text-primary-300'>See all</Text>
              </TouchableOpacity>
            </View>
            <Filter />
          </View>
        }
      />
    </SafeAreaView>
  )
}
