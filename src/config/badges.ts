const IMAGES = import.meta.glob<string>('../assets/education/badges/*.webp', {
  eager: true,
  import: 'default',
})

const image = (slug: string) => IMAGES[`../assets/education/badges/${slug}.webp`]

export interface Badge {
  id: string
  name: string
  year: number
  image: string
}

export const BADGES: Badge[] = [
  { id: '2b795195-213b-4793-94a7-fd358a1b0d0e', name: 'IBM Artificial Intelligence Practitioner Certificate', year: 2023, image: image('ibm-artificial-intelligence-practitioner-certificate') },
  { id: '3dd426da-227b-4518-9294-0c83873d33b6', name: 'Deep Learning using TensorFlow', year: 2021, image: image('deep-learning-using-tensorflow') },
  { id: '7bb282e4-479e-4143-acc3-4cedac845c60', name: 'Accelerated Deep Learning with GPU', year: 2021, image: image('accelerated-deep-learning-with-gpu') },
  { id: '03e570a7-0027-4d08-8d61-9700d7309202', name: 'Deep Learning Essentials', year: 2021, image: image('deep-learning-essentials') },
  { id: '1cbca7f5-7b5a-42b0-b2ed-80b0f4fcf33d', name: 'Machine Learning with Python - Level 1', year: 2021, image: image('machine-learning-with-python-level-1') },
  { id: 'd0bc77e3-c979-42a2-9b7d-4d81a65aea7f', name: 'Spark - Level 1', year: 2021, image: image('spark-level-1') },
  { id: '547c614e-6d14-43f7-8698-3de84d95dd28', name: 'Hadoop Foundations - Level 1', year: 2021, image: image('hadoop-foundations-level-1') },
  { id: '643d99ec-6dc8-472c-b8ef-a9f463dfc289', name: 'Big Data Foundations - Level 1', year: 2021, image: image('big-data-foundations-level-1') },
  { id: '10c29588-f30b-451a-9858-700ea0864bb8', name: 'IBM Blockchain Essentials V2', year: 2021, image: image('ibm-blockchain-essentials-v2') },
  { id: '6f30e5ed-1ac0-4fa2-a7ac-df55896b2593', name: 'Cloud Essentials', year: 2021, image: image('cloud-essentials') },
  { id: '9b8e7ae5-d154-4916-be19-943e7fdb2111', name: 'Applied Data Science with Python - Level 2', year: 2021, image: image('applied-data-science-with-python-level-2') },
  { id: 'be756ded-25f5-41a0-8409-4f16312555b1', name: 'Data Analysis Using Python', year: 2021, image: image('data-analysis-using-python') },
  { id: '67f88590-ff2c-41e9-927a-fd67fad2f402', name: 'Data Visualization Using Python', year: 2021, image: image('data-visualization-using-python') },
  { id: 'd434eb9e-e319-4216-9adc-9079b493d584', name: 'Python for Data Science', year: 2021, image: image('python-for-data-science') },
]

export const badgeUrl = (id: string) => `https://www.credly.com/badges/${id}/public_url`
