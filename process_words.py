"""
Halcon算子单词提取与词频统计
从算子名称中拆解单词，按出现频率排序
"""
import re
import json
from collections import Counter

# ============================================================
# Halcon 全部算子列表（按功能分类，去重后共 600+ 个）
# ============================================================
operators = """
dev_open_window dev_close_window dev_display dev_set_color dev_set_draw dev_set_line_width
dev_set_colored dev_set_part dev_clear_window dev_update_off dev_update_on dev_get_window
dev_open_file_dialog dev_close_inspect_ctrl dev_open_tool dev_close_tool
read_image write_image get_image_size get_image_type get_image_time
open_file close_file fwrite_string fread_string fnew_line file_exists
list_files list_image_files delete_file copy_file make_dir remove_dir
read_region write_region read_tuple write_tuple read_string write_string
read_contour_xld write_contour_xld read_polygon_xld write_polygon_xld
serialize_region deserialize_region serialize_xld deserialize_xld
serialize_image deserialize_image read_serialized_item write_serialized_item
send_serialized_item receive_serialized_item
open_socket_accept open_socket_connect close_socket send_data receive_data
open_window close_window dump_window dump_window_image set_window_param get_window_param
open_textwindow close_textwindow get_window_extents get_window_type set_window_type
threshold binary_threshold auto_threshold dyn_threshold fast_threshold
char_threshold var_threshold hysteresis_threshold dual_threshold
mean_image median_image gauss_filter smooth_image anisotropic_diffusion
mean_n mean_sp median_separate median_weighted median_rect binomial_filter
eliminate_min_max eliminate_sp edges_image sobel_amp sobel_dir
prewitt_amp roberts laplace laplace_of_gauss highpass_image bandpass_image
derivate_gauss diff_of_gauss edges_sub_pix edges_color lines_gauss lines_facet lines_color
add_image sub_image mult_image div_image abs_image abs_diff_image
invert_image scale_image scale_image_max add_noise_distribution gauss_distribution
illuminate equ_histo_image emphasize gray_opening_shape gray_closing_shape
gray_opening_rect gray_closing_rect gray_erosion_shape gray_dilation_shape
gray_erosion_rect gray_dilation_rect gray_range_rect gray_skeleton gray_tophat gray_bothat
gen_image_proto gen_image_const gen_image_gray_ramp region_to_bin bin_threshold
coherence_image coherence_enhancing_diff photometric_stereo texture_laws
deviation_image entropy_image linear_trans_color trans_from_rgb trans_to_rgb
lut_trans paint_region overpaint_region paint_gray paint_xld
rgb1_to_gray rgb3_to_gray cfa_to_rgb compose2 compose3 compose4 decompose2 decompose3 decompose4
access_channel append_channel channels_to_image image_to_channels
crop_domain crop_domain_rel crop_part crop_rectangle1 change_domain reduce_domain full_domain
zoom_image_factor zoom_image_size affine_trans_image affine_trans_image_size
mirror_image rotate_image polar_trans_image polar_trans_image_ext polar_trans_image_inv
projective_trans_image projective_trans_region
gen_image_surface_first_order gen_image_surface_second_order
gen_rectangle1 gen_rectangle2 gen_circle gen_ellipse gen_region_line gen_region_points
gen_region_polygon gen_region_polygon_filled gen_region_polygon_xld gen_region_contour_xld
gen_empty_region gen_checker_region gen_grid_region gen_random_region gen_random_regions
connection union1 union2 intersection difference complement symm_difference
clip_region clip_region_rel dilation_circle erosion_circle opening_circle closing_circle
dilation_rectangle1 erosion_rectangle1 opening_rectangle1 closing_rectangle1
dilation_golay erosion_golay opening_golay closing_golay
dilation_seq erosion_seq opening_seq closing_seq hit_or_miss hit_or_miss_seq
thickening thickening_seq thinning thinning_seq
minkowski_add1 minkowski_add2 minkowski_sub1 minkowski_sub2
fill_up fill_up_shape close_edges close_edges_length expand_region expand_gray expand_gray_ref
select_shape select_shape_std select_shape_proto select_region select_region_point
select_region_spatial select_gray select_grayvalues_from_channels select_obj copy_obj concat_obj
count_obj area_center area_center_gray moments_region_2nd moments_region_2nd_invar
moments_region_2nd_rel_invar moments_region_3rd moments_region_central moments_gray_plane
region_features shape_trans sort_region shape_histo_point shape_histo_all
inner_circle smallest_rectangle1 smallest_rectangle2 smallest_circle
compactness contlength convexity eccentricity circularity rectangularity roundness
diameter_region orientation_region connect_and_holes distance_transform
skeleton junctions_skeleton pruning split_skeleton_region split_skeleton_lines
get_region_index get_region_chain get_region_contour get_region_convex get_region_points
get_region_polygon get_region_runs get_region_thickness label_to_region region_to_label
regiongrowing regiongrowing_mean regiongrowing_n watersheds watersheds_threshold
boundary dilation1 erosion1 remove_noise_region
gen_contour_polygon_xld gen_contour_polygon_rounded_xld gen_contour_region_xld
gen_contour_nurbs_xld gen_contours_skeleton_xld
get_contour_xld select_contours_xld select_shape_xld select_xld_point
split_contours_xld union_contours_xld union_collinear_contours_xld
union_cocircular_contours_xld union_adjacent_contours_xld union_cotangential_contours_xld
smooth_contours_xld segment_contours_xld fit_line_contour_xld fit_circle_contour_xld
fit_ellipse_contour_xld fit_rectangle2_contour_xld regress_contours_xld
get_contour_angle_xld area_center_xld area_center_points_xld moments_xld moments_any_xld
moments_points_xld length_xld eccentricity_xld compactness_xld convexity_xld circularity_xld
diameter_xld orientation_xld dist_ellipse_contour_xld distance_contours_xld
distance_pc distance_cc distance_cc_min distance_sc distance_lc
distance_pr distance_pl distance_ps distance_sr distance_pp
clip_contours_xld crop_contours_xld sort_contours_xld
intersection_line_circle intersection_circles intersection_segment_line intersection_segments
angle_ll angle_lx line_orientation line_position partition_lines detect_corners_xld
create_shape_model create_shape_model_xld create_scaled_shape_model create_scaled_shape_model_xld
create_aniso_shape_model create_aniso_shape_model_xld find_shape_model find_shape_models
find_scaled_shape_model find_scaled_shape_models find_aniso_shape_model find_aniso_shape_models
get_shape_model_params set_shape_model_param get_shape_model_contours get_shape_model_origin
inspect_shape_model write_shape_model read_shape_model clear_shape_model clear_all_shape_models
determine_shape_model_params
create_ncc_model create_ncc_model_xld find_ncc_model find_ncc_models get_ncc_model_params
set_ncc_model_param get_ncc_model_origin write_ncc_model read_ncc_model clear_ncc_model
clear_all_ncc_models
create_deformable_model create_deformable_model_xld find_deformable_model find_deformable_models
get_deformable_model_params set_deformable_model_param get_deformable_model_contours
write_deformable_model read_deformable_model clear_deformable_model clear_all_deformable_models
create_planar_uncalib_deformable_model create_planar_calib_deformable_model
create_local_deformable_model create_local_deformable_model_xld find_local_deformable_model
get_local_deformable_model_params set_local_deformable_model_param
create_template create_template_rot adapt_template best_match best_match_rot
best_match_mg best_match_rot_mg best_match_pre_mg best_match_rot_pre_mg
fast_match fast_match_mg exhausted_match exhausted_match_mg
create_component_model find_component_model train_model_components
get_component_model_params set_component_model_param get_component_model_tree
get_component_model_relations get_component_model_contours clear_component_model
clear_all_component_models read_component_model write_component_model
create_descriptor_model find_descriptor_model get_descriptor_model_params set_descriptor_model_param
get_descriptor_model_origin get_descriptor_model_points get_descriptor_model_results
write_descriptor_model read_descriptor_model clear_descriptor_model clear_all_descriptor_models
create_variation_model train_variation_model prepare_variation_model prepare_direct_variation_model
compare_variation_model compare_ext_variation_model get_variation_model
clear_variation_model clear_all_variation_models
xyz_to_object_model_3d object_model_3d_to_xyz read_object_model_3d write_object_model_3d
visualize_object_model_3d render_object_model_3d gen_object_model_3d_from_points
gen_box_object_model_3d gen_cylinder_object_model_3d gen_sphere_object_model_3d
gen_plane_object_model_3d gen_empty_object_model_3d copy_object_model_3d
clear_object_model_3d clear_all_object_model_3d surface_normals_object_model_3d
triangulate_object_model_3d smooth_object_model_3d sample_object_model_3d
select_points_object_model_3d distance_object_model_3d area_object_model_3d
volume_object_model_3d moments_object_model_3d smallest_bounding_box_object_model_3d
intersection_plane_object_model_3d fit_primitives_object_model_3d segment_object_model_3d
prepare_object_model_3d refine_object_model_3d reduce_object_model_3d_by_view
object_model_3d_threshold get_object_model_3d_params set_object_model_3d_param
connection_object_model_3d crop_object_model_3d crop_box_object_model_3d clip_object_model_3d
convex_hull_object_model_3d dual_quaternion_compose projective_trans_object_model_3d
rigid_trans_object_model_3d affine_trans_object_model_3d
hom_mat3d_identity hom_mat3d_translate hom_mat3d_rotate hom_mat3d_scale
hom_mat3d_compose hom_mat3d_invert pose_to_hom_mat3d hom_mat3d_to_pose
create_pose read_pose write_pose set_pose_param get_pose_param convert_pose_type
quat_to_pose pose_to_quat quat_compose quat_interpolate quat_normalize quat_conjugate
calibrate_cameras calibrate_hand_eye camera_calibration create_calib_data
set_calib_data_cam_param set_calib_data_observ_points calibrate_cameras
get_calib_data get_calib_data_observ_points get_calib_data_observ_contours clear_calib_data
sim_caltab find_caltab find_marks_and_pose set_calib_cam_param
binocular_calibration binocular_disparity binocular_distance depth_from_focus depth_from_stereo
disparity_to_distance disparity_to_point_3d essential_to_fundamental_matrix
gen_binocular_proj_rectification gen_binocular_rectification_map map_image
gen_image_to_world_plane_map contour_to_world_plane_xld image_points_to_world_plane
gen_radial_distortion_map change_radial_distortion_cam_par change_radial_distortion_image
change_radial_distortion_contours_xld change_radial_distortion_points
create_sheet_of_light_model set_sheet_of_light_param get_sheet_of_light_param
get_sheet_of_light_result measure_profile_sheet_of_light clear_sheet_of_light_model
create_shape_model_3d find_shape_model_3d get_shape_model_3d_params set_shape_model_3d_param
clear_shape_model_3d clear_all_shape_model_3d
create_surface_model find_surface_model find_surface_models get_surface_model_params
set_surface_model_param refine_surface_model_pose clear_surface_model clear_all_surface_models
write_surface_model read_surface_model
read_dl_model write_dl_model apply_dl_model train_dl_model get_dl_model_params set_dl_model_param
gen_dl_model_heatmap get_dl_layer_params set_dl_layer_param create_dl_layer create_dl_model
create_dl_train_param clear_dl_model clear_all_dl_models preprocess_dl_model_images
augment_dl_model_images
read_dl_classifier write_dl_classifier set_dl_classifier_param get_dl_classifier_param
apply_dl_classifier apply_dl_classifier_batchwise clear_dl_classifier clear_all_dl_classifiers
preprocess_dl_classifier_images
read_dl_dataset write_dl_dataset split_dl_dataset create_dl_dataset clear_dl_dataset
clear_all_dl_datasets get_dl_dataset_param set_dl_dataset_param
apply_dl_anomaly_detection apply_dl_ocr apply_dl_instance_segmentation apply_dl_segmentation
apply_dl_detection apply_dl_precision
read_ocr_class_mlp write_ocr_class_mlp trainf_ocr_class_mlp do_ocr_single_class_mlp
do_ocr_multi_class_mlp do_ocr_word_mlp get_ocr_class_mlp_params set_ocr_class_mlp_param
clear_ocr_class_mlp clear_all_ocr_class_mlp create_ocr_class_mlp
read_ocr_class_svm write_ocr_class_svm trainf_ocr_class_svm do_ocr_single_class_svm
do_ocr_multi_class_svm do_ocr_word_svm get_ocr_class_svm_params set_ocr_class_svm_param
clear_ocr_class_svm clear_all_ocr_class_svm create_ocr_class_svm
read_ocr_class_gmm write_ocr_class_gmm trainf_ocr_class_gmm do_ocr_single_class_gmm
do_ocr_multi_class_gmm get_ocr_class_gmm_params clear_ocr_class_gmm clear_all_ocr_class_gmm
create_ocr_class_gmm
read_ocr_class_knn write_ocr_class_knn trainf_ocr_class_knn do_ocr_single_class_knn
do_ocr_multi_class_knn do_ocr_word_knn clear_ocr_class_knn clear_all_ocr_class_knn
create_ocr_class_knn
text_line_orientation text_line_slant find_text select_characters sort_characters
segment_characters append_ocr_trainf concat_ocr_trainf read_ocr_trainf write_ocr_trainf
select_ocr_trainf select_ocr_trainf_names
create_class_mlp train_class_mlp classify_class_mlp evaluate_class_mlp get_class_mlp_params
set_class_mlp_param clear_class_mlp clear_all_class_mlp read_class_mlp write_class_mlp
add_sample_class_mlp add_samples_image_class_mlp add_samples_region_class_mlp
create_class_svm train_class_svm classify_class_svm evaluate_class_svm get_class_svm_params
set_class_svm_param clear_class_svm clear_all_class_svm read_class_svm write_class_svm
add_sample_class_svm reduce_class_svm
create_class_gmm train_class_gmm classify_class_gmm evaluate_class_gmm get_class_gmm_params
set_class_gmm_param clear_class_gmm clear_all_class_gmm read_class_gmm write_class_gmm
add_sample_class_gmm
create_class_knn train_class_knn classify_class_knn evaluate_class_knn get_class_knn_params
set_class_knn_param clear_class_knn clear_all_class_knn read_class_knn write_class_knn
add_sample_class_knn
create_class_lut_mlp create_class_lut_svm create_class_lut_gmm clear_class_lut clear_all_class_lut
classify_class_lut train_class_lut evaluate_class_lut
create_bar_code_model find_bar_code get_bar_code_object get_bar_code_result
get_bar_code_param set_bar_code_param clear_bar_code_model clear_all_bar_code_models
read_bar_code_model write_bar_code_model
create_data_code_2d_model find_data_code_2d get_data_code_2d_object get_data_code_2d_results
get_data_code_2d_param set_data_code_2d_param query_data_code_2d_params
clear_data_code_2d_model clear_all_data_code_2d_models read_data_code_2d_model
write_data_code_2d_model create_training_data_code_2d_model train_data_code_2d_model
create_metrology_model set_metrology_model_param get_metrology_model_param
set_metrology_object_param get_metrology_object_param set_metrology_object_fuzzy_param
get_metrology_object_fuzzy_param add_metrology_object_circle_measure
add_metrology_object_ellipse_measure add_metrology_object_generic
add_metrology_object_line_measure add_metrology_object_rectangle2_measure
align_metrology_model apply_metrology_model get_metrology_object_measures
get_metrology_object_model_contour get_metrology_object_num_instances
get_metrology_object_result get_metrology_object_result_contour
clear_metrology_model clear_metrology_object copy_metrology_model
read_metrology_model write_metrology_model reset_metrology_object_fuzzy_param
measure_pairs measure_pos fuzzy_measure_pairs fuzzy_measure_pos fuzzy_measure_pairing
gen_measure_arc gen_measure_rectangle2 close_measure close_all_measures
measure_projection measure_thresh reset_fuzzy_measure set_fuzzy_measure
set_fuzzy_measure_norm_pair translate_measure
create_texture_inspection_model train_texture_inspection_model apply_texture_inspection_model
get_texture_inspection_model_params set_texture_inspection_model_param clear_texture_inspection_model
create_bead_inspection_model train_bead_inspection_model apply_bead_inspection_model
get_bead_inspection_model_params set_bead_inspection_model_param clear_bead_inspection_model
estimate_noise add_noise_white add_noise_white_contour_xld spatter_noise
get_mposition get_mbutton get_mshape query_all_colors query_font
query_available_dl_devices query_bar_code_params query_data_code_2d_params
get_chapter_info get_keywords
wait_seconds count_seconds get_system_time set_system
tuple_gen_const tuple_gen_sequence tuple_rand tuple_abs tuple_acos tuple_add tuple_and
tuple_asin tuple_atan tuple_atan2 tuple_ceil tuple_concat tuple_cos tuple_cosh tuple_cumul
tuple_deg tuple_deviation tuple_environment tuple_equal tuple_exp tuple_find tuple_first_n
tuple_floor tuple_fmod tuple_greater tuple_greater_equal tuple_int tuple_is_number
tuple_is_int tuple_is_real tuple_is_string tuple_is_mixed tuple_last_n tuple_ldexp
tuple_length tuple_less tuple_less_equal tuple_log tuple_log10 tuple_lsq tuple_max
tuple_max2 tuple_mean tuple_median tuple_min tuple_min2 tuple_mod tuple_mult tuple_neg
tuple_not tuple_not_equal tuple_or tuple_ord tuple_ords tuple_pow tuple_rad tuple_real
tuple_remove tuple_replace tuple_round tuple_select tuple_select_mask tuple_select_range
tuple_select_rank tuple_sgn tuple_sin tuple_sinh tuple_sort tuple_sort_index tuple_split
tuple_sqrt tuple_str tuple_str_first_n tuple_str_last_n tuple_str_len tuple_str_rfind
tuple_str_rstr tuple_str_split tuple_strchr tuple_strrchr tuple_strstr tuple_substr
tuple_tan tuple_tanh tuple_uniq tuple_xor
hom_mat2d_identity hom_mat2d_translate hom_mat2d_rotate hom_mat2d_scale
hom_mat2d_compose hom_mat2d_invert vector_angle_to_rigid
affine_trans_contour_xld affine_trans_region affine_trans_polygon_xld
affine_trans_point_2d projective_trans_contour_xld polar_trans_contour_xld
polar_trans_region polar_trans_image_inv
get_region_thickness hamming_distance hamming_distance_norm hamming_change_region
moments_region_2nd_invar moments_region_2nd_rel_invar moments_region_3rd
moments_region_central moments_gray_plane elliptic_axis elliptic_axis_gray
runlength_features cooc_feature_image cooc_feature_matrix
gen_cooc_matrix gen_highpass gen_lowpass gen_bandpass gen_bandfilter
gen_derivative_filter gen_sin_bandpass gen_gauss_filter gen_mean_filter
gen_principal_curvature gen_psf_defocus gen_psf_motion
fft_image fft_generic fft_image_inv rft_generic energy_gabor
convol_image convol_gabor conval_fft filter_gabor
phase_deg phase_rad unwrap_phase unwrap2_phase
optical_flow_mg optical_flow_scale pow_image log_image
create_camera_setup create_camera_setup_cam set_camera_setup_cam_param
get_camera_setup_cam_param set_camera_setup_param get_camera_setup_param
clear_camera_setup clear_all_camera_setups
camera_calibration_calibrate_3d camera_calibration_calibrate
create_calib_descriptor_model create_calib_descriptor_model_calib clear_calib_descriptor_model
clear_all_calib_descriptor_models find_calib_descriptor_model get_calib_descriptor_model_params
set_calib_descriptor_model_param set_calib_descriptor_model_points
self_calibration stationary_camera_self_calibration
radial_distortion_self_calibration
reconstruct_3d_from_fundamental_matrix rel_pose_to_fundamental_matrix
intersect_lines_of_sight reconstruct_height
proj_match_points_ransac proj_match_points_ransac_guided
map_pose_to_monocular_data gen_spherical_mosaic
bundle_adjust_mosaics bundle_adjust_mosaics_multi
calibrate_sheet_of_light
dilation2 erosion2 opening closing
boundary_gauss contour_point_num_hl
edge_sub_pix edge_color edge_orientation
texture_inspection_model_set_preprocessing_sample
"""

# ============================================================
# 处理：拆分单词 + 统计词频
# ============================================================

# 要忽略的短词/数字/缩写
stop_words = {
    '1', '2', '3', '2d', '3d', 'n', 'xld', 'mlp', 'svm', 'gmm', 'knn', 'lut',
    'mg', 'hl', 'pre', 'std', 'seq', 'ext', 'rel', 'inv', 'ref', 'obj',
    'num', 'cam', 'dl', 'ocr', 'psf', 'fft', 'rft', 'gabor', 'log', 'pow',
    'lo', 'go', 'cc', 'pc', 'sc', 'lc', 'pr', 'pl', 'ps', 'sr', 'pp',
    'll', 'lx', 'rgb', 'cfa', 'ncc', 'xld', 'deg', 'rad', 'abs', 'cos', 'sin',
    'tan', 'exp', 'int', 'str', 'ord', 'chr', 'sgn', 'max', 'min', 'mod',
    'fmod', 'not', 'and', 'or', 'xor', 'lsq', 'uniq', 'len', 'sgn',
    'if', 'for', 'to', 'of', 'in', 'by', 'is', 'on', 'as', 'at', 'be', 'no',
    'all', 'any', 'new', 'old', 'get', 'set', 'add', 'sub', 'div', 'mul', 'neg',
    'gen', 'put', 'use', 'via', 'per', 'off', 'up', 'do', 'ok',
}

def split_operator(op_name):
    """将算子名拆解为单词列表
    如: 'read_image' -> ['read', 'image']
        'gen_rectangle1' -> ['gen', 'rectangle']
        'xyz_to_object_model_3d' -> ['xyz', 'to', 'object', 'model']
    """
    # 去掉末尾数字
    cleaned = re.sub(r'\d+$', '', op_name)
    # 按下划线拆分
    parts = cleaned.split('_')
    words = []
    for p in parts:
        p = p.strip()
        if not p:
            continue
        # 跳过纯数字
        if p.isdigit():
            continue
        # 跳过停用词
        if p.lower() in stop_words:
            continue
        # 跳过太短的（1个字母）
        if len(p) <= 1:
            continue
        # 统一小写
        words.append(p.lower())
    return words

# 统计词频
word_counter = Counter()
word_operators = {}  # word -> list of operators containing this word

for op in operators.strip().split():
    op = op.strip()
    if not op:
        continue
    words = split_operator(op)
    for w in words:
        word_counter[w] += 1
        if w not in word_operators:
            word_operators[w] = []
        if op not in word_operators[w]:
            word_operators[w].append(op)

# 按频率从高到低排序
sorted_words = word_counter.most_common()

print(f"总共提取到 {len(sorted_words)} 个不重复单词")
print(f"\n前30高频词：")
for i, (word, count) in enumerate(sorted_words[:30]):
    print(f"  {i+1}. {word}: {count}次 - 算子: {word_operators[word][:5]}")

print(f"\n词频分布:")
print(f"  出现≥20次: {sum(1 for _, c in sorted_words if c >= 20)}")
print(f"  出现≥10次: {sum(1 for _, c in sorted_words if c >= 10)}")
print(f"  出现≥5次:  {sum(1 for _, c in sorted_words if c >= 5)}")
print(f"  出现≥3次:  {sum(1 for _, c in sorted_words if c >= 3)}")
print(f"  出现≥2次:  {sum(1 for _, c in sorted_words if c >= 2)}")

# ============================================================
# 生成 JS 数据文件
# ============================================================

# 单词释义数据库（手动补充核心词汇的Halcon语境释义）
word_meanings = {
    'image': ('图像', 'Halcon中最基本的数据类型，表示一幅灰度/彩色图像'),
    'read': ('读取', '从文件或设备读取数据'),
    'write': ('写入', '将数据保存到文件'),
    'region': ('区域', '图像中的连通像素集合，是Halcon分割后的基本对象'),
    'shape': ('形状', '区域的几何形态特征'),
    'model': ('模型', '用于匹配或分类的预训练模板/网络'),
    'create': ('创建', '构造一个数据结构或模型'),
    'find': ('查找', '在图像中搜索匹配的目标'),
    'threshold': ('阈值', '图像分割的基本方法，根据灰度值范围提取区域'),
    'measure': ('测量', '对图像中的几何特征进行精密测量'),
    'contour': ('轮廓', 'XLD轮廓，亚像素精度的边缘表示'),
    'circle': ('圆形', '圆形结构元素或圆形区域'),
    'rectangle': ('矩形', '矩形结构元素或矩形区域'),
    'line': ('直线', '直线段或线状结构'),
    'point': ('点', '像素坐标点'),
    'object': ('对象', 'Halcon中的数据结构实例'),
    'template': ('模板', '预定义的图像模式用于匹配'),
    'match': ('匹配', '在图像中定位模板的过程'),
    'filter': ('滤波', '对图像进行卷积滤波处理'),
    'noise': ('噪声', '图像中的随机干扰信号'),
    'calibrate': ('标定', '确定相机的内外参数'),
    'camera': ('相机', '图像采集设备'),
    'pose': ('位姿', '物体在三维空间中的位置和姿态'),
    'transform': ('变换', '坐标或图像的几何变换'),
    'distortion': ('畸变', '镜头引起图像几何失真'),
    'stereo': ('立体', '双目或多目视觉'),
    'binocular': ('双目', '使用两个相机进行立体视觉'),
    'depth': ('深度', '物体到相机的距离信息'),
    'surface': ('曲面/表面', '物体的三维表面模型'),
    'plane': ('平面', '二维平面'),
    'matrix': ('矩阵', '数学矩阵，用于变换和计算'),
    'classification': ('分类', '将目标划分到预定义类别'),
    'classifier': ('分类器', '执行分类任务的算法模型'),
    'training': ('训练', '使用数据优化模型参数的过程'),
    'sample': ('样本', '用于训练或评估的数据实例'),
    'evaluate': ('评估', '测试模型的性能指标'),
    'detection': ('检测', '在图像中发现目标物体'),
    'anomaly': ('异常', '不符合正常模式的样本'),
    'segmentation': ('分割', '将图像划分为不同区域'),
    'instance': ('实例', '单个目标对象的检测与分割'),
    'descriptor': ('描述子', '用于描述图像特征的向量'),
    'deformable': ('可变形', '允许形状在一定范围内变化的匹配'),
    'variation': ('变化', '与参考模式的偏差'),
    'inspection': ('检查', '检测产品缺陷或偏差'),
    'texture': ('纹理', '图像中的重复结构模式'),
    'bead': ('胶路', '粘合/密封胶条的视觉检测'),
    'metrology': ('计量', '精密几何测量'),
    'feature': ('特征', '描述图像或区域属性的数值'),
    'edge': ('边缘', '图像中灰度剧烈变化的地方'),
    'skeleton': ('骨架', '区域的中心线表示'),
    'connection': ('连通', '将区域分解为连通分量'),
    'distance': ('距离', '点或几何对象之间的空间间隔'),
    'intersection': ('交集', '两个区域的公共部分'),
    'difference': ('差集', '从一个区域减去另一个区域'),
    'complement': ('补集', '区域的补集'),
    'dilation': ('膨胀', '扩大区域的形态学操作'),
    'erosion': ('腐蚀', '缩小区域的形态学操作'),
    'opening': ('开运算', '先腐蚀后膨胀，去除小结构'),
    'closing': ('闭运算', '先膨胀后腐蚀，填充小孔洞'),
    'morphology': ('形态学', '基于形状的图像处理方法'),
    'gray': ('灰度', '图像的亮度信息'),
    'histogram': ('直方图', '灰度值的统计分布'),
    'equalize': ('均衡化', '拉伸直方图以增强对比度'),
    'domain': ('定义域', '图像中有效的像素范围'),
    'channel': ('通道', '多光谱图像的一个波段'),
    'affine': ('仿射', '保持平行关系的几何变换'),
    'projective': ('投影', '透视投影变换'),
    'polar': ('极坐标', '使用角度和半径的坐标系统'),
    'rigid': ('刚体', '保持距离和角度的三维变换'),
    'quaternion': ('四元数', '用于表示三维旋转的数学工具'),
    'mosaic': ('拼接', '多张图像合成为一张大图'),
    'fusion': ('融合', '结合多种信息源'),
    'photometric': ('光度', '与光照和反射相关的测量'),
    'stereo_vision': ('立体视觉', '从多视角图像恢复深度信息'),
    'reconstruction': ('重建', '从二维图像恢复三维结构'),
    'rectification': ('校正', '使图像对极线对齐的变换'),
    'disparity': ('视差', '同一物点在两幅图像中的位置差'),
    'fundamental': ('基本', '对极几何中的基本矩阵'),
    'essential': ('本质', '归一化相机坐标下的对极几何矩阵'),
    'coordinate': ('坐标', '空间位置的数值表示'),
    'vector': ('向量', '有方向的量'),
    'angle': ('角度', '两条直线间的旋转量'),
    'identity': ('单位', '不改变的变换矩阵'),
    'compose': ('组合', '将多个变换合并为一个'),
    'invert': ('求逆', '计算变换的反向操作'),
    'scale': ('缩放', '改变图像或区域的尺寸'),
    'rotate': ('旋转', '围绕某个点转动'),
    'translate': ('平移', '沿某个方向移动'),
    'mirror': ('镜像', '关于某轴的反射变换'),
    'crop': ('裁剪', '提取图像或区域的一部分'),
    'zoom': ('缩放', '改变图像的显示比例'),
    'reduce': ('缩减', '减小范围或尺寸'),
    'select': ('选择', '根据条件筛选区域'),
    'sort': ('排序', '按指定顺序排列'),
    'split': ('拆分', '将整体分解成部分'),
    'union': ('合并', '将多个区域合并为一个'),
    'smooth': ('平滑', '减少噪声或锯齿效应'),
    'fill': ('填充', '补全区域内部的空洞'),
    'clear': ('清除', '释放内存中的对象'),
    'param': ('参数', '控制算法行为的设置值'),
    'result': ('结果', '算法输出的数据'),
    'tree': ('树', '层次化的数据结构'),
    'relation': ('关系', '组件之间的空间或逻辑联系'),
    'component': ('组件', '匹配模型中的子部件'),
    'origin': ('原点', '坐标系或模型的参考点'),
    'color': ('颜色', '图像的三通道色彩信息'),
    'window': ('窗口', 'Halcon图形显示窗口'),
    'display': ('显示', '将图像或数据可视化'),
    'serialize': ('序列化', '将对象转换为可存储的格式'),
    'deserialize': ('反序列化', '从存储格式恢复对象'),
    'socket': ('套接字', '网络通信的端点'),
    'cooc': ('共生', '像素灰度的共现关系'),
    'moment': ('矩', '描述形状特征的统计量'),
    'axis': ('轴', '区域的等效椭圆主轴'),
    'compactness': ('紧凑度', '形状接近圆形的程度'),
    'convexity': ('凸性', '区域接近凸形状的程度'),
    'circularity': ('圆度', '区域接近正圆的度量'),
    'eccentricity': ('离心率', '椭圆偏离圆的程度'),
    'rectangularity': ('矩形度', '区域接近矩形的程度'),
    'orientation': ('方向', '区域的主轴角度'),
    'diameter': ('直径', '区域的最大内切圆直径'),
    'length': ('长度', '轮廓或线段的延伸距离'),
    'area': ('面积', '区域的像素总数'),
    'center': ('中心', '区域的重心坐标'),
    'boundary': ('边界', '区域的外围像素'),
    'convex': ('凸包', '包含区域所有点的最小凸集'),
    'hull': ('外壳', '包裹点集的边界'),
    'norm': ('范数', '向量或矩阵的大小度量'),
    'corner': ('角点', '图像中梯度变化剧烈的点'),
    'harris': ('Harris角点', '经典的角点检测算法'),
    'optical': ('光学', '与光传播和处理相关的'),
    'flow': ('流', '光流，运动估计的基础'),
    'energy': ('能量', 'Gabor滤波器的响应强度'),
    'phase': ('相位', '频域中的角度信息'),
    'unwrap': ('解包裹', '消除相位的不连续性'),
    'motion': ('运动', '物体的动态变化'),
    'focus': ('对焦', '图像的清晰度信息'),
    'radial': ('径向', '沿半径方向的畸变'),
    'principal': ('主', '主曲率或主成分'),
    'curvature': ('曲率', '曲面或曲线偏离平直的程度'),
    'gauss': ('高斯', '经典的平滑滤波算法'),
    'mean': ('均值', '平均值滤波，邻域像素均值'),
    'median': ('中值', '中值滤波，去除椒盐噪声'),
    'sobel': ('Sobel', '经典的一阶边缘检测算子'),
    'prewitt': ('Prewitt', '基于差分的一阶边缘检测'),
    'roberts': ('Roberts', '基于对角差分的边缘检测'),
    'laplace': ('拉普拉斯', '二阶导数边缘检测算子'),
    'derivate': ('导数', '图像灰度的变化率'),
    'binomial': ('二项式', '基于二项式系数的平滑滤波'),
    'coherence': ('相干性', '图像结构的各向异性度量'),
    'diffusion': ('扩散', '基于PDE的图像平滑方法'),
    'anisotropic': ('各向异性', '方向相关的滤波特性'),
    'entropy': ('熵', '图像灰度的混乱程度'),
    'deviation': ('偏差', '灰度值与均值的偏离程度'),
    'illuminate': ('光照', '校正图像的不均匀光照'),
    'emphasize': ('增强', '强化图像的高频细节'),
    'highpass': ('高通', '保留高频分量的滤波'),
    'lowpass': ('低通', '保留低频分量的滤波'),
    'bandpass': ('带通', '保留特定频率范围的滤波'),
}

# 生成 JS 数组
output_lines = []
rank = 1
for word, count in sorted_words:
    if count < 2:  # 只保留出现2次以上的
        break

    info = word_meanings.get(word, ('', ''))
    meaning_cn = info[0]
    halcon_meaning = info[1]

    # 该词的关联算子（最多5个）
    ops = word_operators[word][:5]

    # 音标（手动标注核心词）
    phonetics = {
        'image': '/ˈɪmɪdʒ/',
        'read': '/riːd/',
        'write': '/raɪt/',
        'region': '/ˈriːdʒən/',
        'shape': '/ʃeɪp/',
        'model': '/ˈmɒdl/',
        'create': '/kriˈeɪt/',
        'find': '/faɪnd/',
        'threshold': '/ˈθreʃhoʊld/',
        'measure': '/ˈmeʒər/',
        'contour': '/ˈkɒntʊr/',
        'circle': '/ˈsɜːrkl/',
        'rectangle': '/ˈrektæŋɡl/',
        'line': '/laɪn/',
        'point': '/pɔɪnt/',
        'object': '/ˈɒbdʒɪkt/',
        'template': '/ˈtempleɪt/',
        'match': '/mætʃ/',
        'filter': '/ˈfɪltər/',
        'noise': '/nɔɪz/',
        'calibrate': '/ˈkælɪbreɪt/',
        'camera': '/ˈkæmərə/',
        'pose': '/poʊz/',
        'transform': '/trænsˈfɔːrm/',
        'distortion': '/dɪˈstɔːrʃn/',
        'stereo': '/ˈsterioʊ/',
        'depth': '/depθ/',
        'surface': '/ˈsɜːrfɪs/',
        'matrix': '/ˈmeɪtrɪks/',
        'classification': '/ˌklæsɪfɪˈkeɪʃn/',
        'classifier': '/ˈklæsɪfaɪər/',
        'training': '/ˈtreɪnɪŋ/',
        'sample': '/ˈsæmpl/',
        'detection': '/dɪˈtekʃn/',
        'anomaly': '/əˈnɒməli/',
        'segmentation': '/ˌseɡmenˈteɪʃn/',
        'descriptor': '/dɪˈskrɪptər/',
        'deformable': '/dɪˈfɔːrməbl/',
        'variation': '/ˌveriˈeɪʃn/',
        'inspection': '/ɪnˈspekʃn/',
        'texture': '/ˈtekstʃər/',
        'metrology': '/mɪˈtrɒlədʒi/',
        'feature': '/ˈfiːtʃər/',
        'edge': '/edʒ/',
        'skeleton': '/ˈskelɪtn/',
        'connection': '/kəˈnekʃn/',
        'distance': '/ˈdɪstəns/',
        'intersection': '/ˌɪntərˈsekʃn/',
        'difference': '/ˈdɪfrəns/',
        'dilation': '/daɪˈleɪʃn/',
        'erosion': '/ɪˈroʊʒn/',
        'opening': '/ˈoʊpnɪŋ/',
        'closing': '/ˈkloʊzɪŋ/',
        'gray': '/ɡreɪ/',
        'histogram': '/ˈhɪstəɡræm/',
        'domain': '/doʊˈmeɪn/',
        'channel': '/ˈtʃænl/',
        'affine': '/əˈfaɪn/',
        'projective': '/prəˈdʒektɪv/',
        'polar': '/ˈpoʊlər/',
        'rigid': '/ˈrɪdʒɪd/',
        'quaternion': '/kwəˈtɜːrniən/',
        'mosaic': '/moʊˈzeɪɪk/',
        'reconstruction': '/ˌriːkənˈstrʌkʃn/',
        'disparity': '/dɪˈspærəti/',
        'fundamental': '/ˌfʌndəˈmentl/',
        'essential': '/ɪˈsenʃl/',
        'coordinate': '/koʊˈɔːrdɪneɪt/',
        'vector': '/ˈvektər/',
        'angle': '/ˈæŋɡl/',
        'identity': '/aɪˈdentəti/',
        'scale': '/skeɪl/',
        'rotate': '/ˈroʊteɪt/',
        'translate': '/trænsˈleɪt/',
        'mirror': '/ˈmɪrər/',
        'crop': '/krɒp/',
        'select': '/sɪˈlekt/',
        'sort': '/sɔːrt/',
        'split': '/splɪt/',
        'union': '/ˈjuːniən/',
        'smooth': '/smuːð/',
        'fill': '/fɪl/',
        'clear': '/klɪr/',
        'param': '/pəˈræm/',
        'result': '/rɪˈzʌlt/',
        'component': '/kəmˈpoʊnənt/',
        'window': '/ˈwɪndoʊ/',
        'display': '/dɪˈspleɪ/',
        'serialize': '/ˈsɪəriəlaɪz/',
        'compactness': '/kəmˈpæktnəs/',
        'convexity': '/kɒnˈveksɪti/',
        'circularity': '/sərkjʊˈlærɪti/',
        'eccentricity': '/ˌeksenˈtrɪsɪti/',
        'orientation': '/ˌɔːriənˈteɪʃn/',
        'diameter': '/daɪˈæmɪtər/',
        'length': '/leŋθ/',
        'area': '/ˈeriə/',
        'center': '/ˈsentər/',
        'boundary': '/ˈbaʊndri/',
        'moment': '/ˈmoʊmənt/',
        'axis': '/ˈæksɪs/',
        'optical': '/ˈɒptɪkl/',
        'flow': '/floʊ/',
        'energy': '/ˈenərdʒi/',
        'phase': '/feɪz/',
        'motion': '/ˈmoʊʃn/',
        'focus': '/ˈfoʊkəs/',
        'radial': '/ˈreɪdiəl/',
        'principal': '/ˈprɪnsəpl/',
        'curvature': '/ˈkɜːrvətʃər/',
        'gauss': '/ɡaʊs/',
        'mean': '/miːn/',
        'median': '/ˈmiːdiən/',
        'sobel': '/ˈsoʊbəl/',
        'binomial': '/baɪˈnoʊmiəl/',
        'coherence': '/koʊˈhɪrəns/',
        'diffusion': '/dɪˈfjuːʒn/',
        'entropy': '/ˈentrəpi/',
        'deviation': '/ˌdiːviˈeɪʃn/',
        'illuminate': '/ɪˈluːmɪneɪt/',
        'emphasize': '/ˈemfəsaɪz/',
        'corner': '/ˈkɔːrnər/',
        'photometric': '/ˌfoʊtəˈmetrɪk/',
        'binocular': '/baɪˈnɒkjʊlər/',
        'rectification': '/ˌrektɪfɪˈkeɪʃn/',
        'colored': '/ˈkʌlərd/',
        'running': '/ˈrʌnɪŋ/',
        'mark': '/mɑːrk/',
    }

    phonetic = phonetics.get(word, '')

    output_lines.append(f"""  {{
    word: "{word}",
    phonetic: "{phonetic}",
    meaning: "{meaning_cn}",
    halconMeaning: "{halcon_meaning}",
    operators: {json.dumps(ops)},
    frequency: {count},
    rank: {rank}
  }}""")
    rank += 1
    if rank > 300:  # 最多300个词
        break

# 写入JS文件
js_content = "// 自动生成的Halcon算子单词数据\n// 共 {} 个单词，按词频从高到低排序\nconst WORD_DATA = [\n".format(rank - 1)
js_content += ",\n".join(output_lines)
js_content += "\n];\n"

output_path = r'E:\claude code\小项目\机器视觉英语单词背诵\word_data.js'
with open(output_path, 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"\n✅ 已生成 {rank-1} 个单词数据 -> {output_path}")
