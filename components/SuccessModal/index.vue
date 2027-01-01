<template>
    <Modal @close-dialog="() =>  {
            closeModal()
        }"
        width="400px"
        background-color="#171717">

            <div class="w-full h-fit flex flex-col items-center">
                
                <div class="w-full rounded-t-3xl h-fit pt-[50px] pb-[20px] flex flex-col items-center justify-center">
                    <img src="/images/check.svg" class="h-[50px] rounded-full border-white border-[3px] p-"/>
                </div>

                <div class="flex flex-col items-center mt-5 pb-9">
                    <p class="font-bold text-[22px]">Great!</p>

                    <p>Thank you for subscribing to my newsletter.</p>

                    <button @click="() => closeModal()"
				            class="text-[#0A0610] mt-7 rounded-[10px] bg-white w-full md:w-[300px] text-[15px] font-semibold py-[12px] px-3">
                            Done</button>

                </div>
                
            </div>


    </Modal>
</template>


<script setup>
    const emits = defineEmits(['close']);
    const loading = ref(false);


    function closeModal() {
        if (loading.value) return;
        emits('close');
    }

</script>


<style scoped>
    .warning{
        color: white;
        border: none;
        border-radius: 3px;
        width: 100%;
        font-size: 14px;
        padding: 0px 10px;
        text-align: center;
    }
</style>